import 'dotenv/config';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { z } from 'zod';
import { AdminRole, PrismaClient } from '../src/generated/prisma/client';
import { hashPassword, verifyPassword } from '../src/lib/security';

// Sets doctor login emails and/or passwords. Nothing is written to the repo:
// pass the updates in the DOCTOR_LOGIN_UPDATES environment variable for one run, e.g.
// DOCTOR_LOGIN_UPDATES='[{"currentEmail":"dinesh.davuluru@dhhospitals.local","email":"doctor@example.com","password":"..."}]' npm run logins:doctors
// Passwords are stored only as hashes and are never printed.

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('DATABASE_URL is required.');

const updateSchema = z.array(
  z.object({
    currentEmail: z.email().transform((value) => value.trim().toLowerCase()),
    email: z.email().max(320).transform((value) => value.trim().toLowerCase()).optional(),
    password: z.string().min(16).max(128).optional(),
  }).refine((value) => value.email || value.password, 'Each update needs an email or a password.'),
);

const rawUpdates = process.env.DOCTOR_LOGIN_UPDATES;
if (!rawUpdates) throw new Error('DOCTOR_LOGIN_UPDATES is required.');
const updates = updateSchema.parse(JSON.parse(rawUpdates));

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: databaseUrl }),
});

async function main() {
  for (const update of updates) {
    const account = await prisma.adminUser.findUnique({
      where: { email: update.currentEmail },
      select: { id: true, name: true, role: true },
    });
    if (!account || account.role !== AdminRole.DOCTOR) {
      throw new Error(`No doctor login found for ${update.currentEmail}.`);
    }

    const data: { email?: string; passwordHash?: string } = {};
    if (update.email) data.email = update.email;
    if (update.password) data.passwordHash = await hashPassword(update.password);
    await prisma.$transaction(async (transaction) => {
      await transaction.adminUser.update({ where: { id: account.id }, data });
      // Ending sessions makes a changed password take effect immediately.
      if (update.password) await transaction.adminSession.deleteMany({ where: { userId: account.id } });
    });

    const finalEmail = update.email ?? update.currentEmail;
    const passwordCheck = update.password
      ? (await verifyPassword(update.password, (await prisma.adminUser.findUniqueOrThrow({ where: { id: account.id }, select: { passwordHash: true } })).passwordHash)
        ? 'password set and verified'
        : 'PASSWORD VERIFICATION FAILED')
      : 'password unchanged';
    console.log(`${account.name}: login email ${finalEmail}; ${passwordCheck}`);
  }
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
