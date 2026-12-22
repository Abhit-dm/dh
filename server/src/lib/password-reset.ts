import { NextResponse, type NextRequest } from 'next/server';
import { ApiError, readJson } from '@/lib/http';
import { getPrisma } from '@/lib/prisma';
import { forgotPasswordSchema, resetPasswordSchema } from '@/lib/validation';
import {
  assertSameOrigin,
  createOpaqueSessionToken,
  hashPassword,
  hashSessionToken,
} from '@/lib/security';
import { sendPasswordResetEmail } from '@/lib/email';
import { recordAudit } from '@/lib/audit';

const RESET_TOKEN_TTL_MS = 30 * 60_000;
const GENERIC_RESPONSE = {
  message: 'If an account exists for that email, a password reset link has been sent.',
};

function resetBaseUrl() {
  const origin = process.env.APP_ORIGIN?.trim().replace(/\/$/, '');
  if (!origin) throw new Error('APP_ORIGIN is required to build password reset links.');
  return origin;
}

export async function requestPasswordReset(request: NextRequest) {
  assertSameOrigin(request);
  const input = await readJson(request, forgotPasswordSchema);
  const prisma = getPrisma();
  const user = await prisma.adminUser.findUnique({
    where: { email: input.email },
    select: { id: true, name: true, email: true, isActive: true },
  });

  // Always answer the same way so the form cannot be used to discover accounts.
  if (user?.isActive) {
    const token = createOpaqueSessionToken();
    await prisma.adminUser.update({
      where: { id: user.id },
      data: {
        passwordResetTokenHash: hashSessionToken(token),
        passwordResetExpiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
      },
    });
    const resetUrl = `${resetBaseUrl()}/admin/reset-password?token=${encodeURIComponent(token)}`;
    await sendPasswordResetEmail(user.email, user.name, resetUrl);
  }

  return NextResponse.json(GENERIC_RESPONSE, { headers: { 'Cache-Control': 'no-store' } });
}

export async function completePasswordReset(request: NextRequest) {
  assertSameOrigin(request);
  const input = await readJson(request, resetPasswordSchema);
  const prisma = getPrisma();
  const user = await prisma.adminUser.findFirst({
    where: {
      passwordResetTokenHash: hashSessionToken(input.token),
      passwordResetExpiresAt: { gt: new Date() },
      isActive: true,
    },
    select: { id: true },
  });
  if (!user) {
    throw new ApiError(400, 'INVALID_RESET_TOKEN', 'This reset link is invalid or has expired. Please request a new one.');
  }

  const passwordHash = await hashPassword(input.newPassword);
  await prisma.$transaction(async (transaction) => {
    await transaction.adminUser.update({
      where: { id: user.id },
      data: {
        passwordHash,
        passwordResetTokenHash: null,
        passwordResetExpiresAt: null,
        failedLoginAttempts: 0,
        lockedUntil: null,
      },
    });
    // Sign out every existing session so a stolen session cannot survive the reset.
    await transaction.adminSession.deleteMany({ where: { userId: user.id } });
    await recordAudit(transaction, {
      actorId: user.id,
      action: 'PASSWORD_RESET',
      resource: 'admin-session',
      resourceId: user.id,
      fields: [],
    });
  });

  return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
}
