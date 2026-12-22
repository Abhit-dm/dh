import 'dotenv/config';
import { randomBytes } from 'node:crypto';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { AdminRole, PrismaClient } from '../src/generated/prisma/client';
import { hashPassword } from '../src/lib/security';

// Creates one doctor login per listed doctor. Existing accounts are left unchanged.
// Generated passwords are printed once to this terminal and stored only as hashes.
// Run after the database is migrated and seeded: npm run accounts:doctors

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('DATABASE_URL is required.');

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: databaseUrl }),
});

const doctorLogins = [
  { doctorName: 'DR. DINESH DAVULURU', loginId: 'dinesh.davuluru@dhhospitals.local' },
  { doctorName: 'DR. HAASITHA CHIGURUPATI', loginId: 'haasitha.chigurupati@dhhospitals.local' },
  { doctorName: 'DR. SAI HARSHITHA SUNKAVALLY', loginId: 'sai.sunkavally@dhhospitals.local' },
];

function generatePassword() {
  // 18 random bytes encoded as 24 URL-safe characters.
  return randomBytes(18).toString('base64url');
}

async function main() {
  const created: Array<{ name: string; loginId: string; password: string }> = [];
  const skipped: string[] = [];

  for (const { doctorName, loginId } of doctorLogins) {
    const doctor = await prisma.doctor.findFirst({
      where: { name: doctorName },
      select: { id: true, name: true },
    });
    if (!doctor) throw new Error(`Doctor not found in database: ${doctorName}`);

    const existing = await prisma.adminUser.findFirst({
      where: { OR: [{ doctorId: doctor.id }, { email: loginId }] },
      select: { id: true },
    });
    if (existing) {
      skipped.push(`${loginId} (already exists)`);
      continue;
    }

    const password = generatePassword();
    await prisma.adminUser.create({
      data: {
        email: loginId,
        name: doctor.name,
        role: AdminRole.DOCTOR,
        doctorId: doctor.id,
        passwordHash: await hashPassword(password),
      },
    });
    created.push({ name: doctor.name, loginId, password });
  }

  for (const account of created) {
    console.log(`Created: ${account.name}`);
    console.log(`  Login ID: ${account.loginId}`);
    console.log(`  Temporary password: ${account.password}`);
  }
  for (const line of skipped) console.log(`Skipped: ${line}`);
  if (created.length === 0 && skipped.length === 0) console.log('Nothing to do.');
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
