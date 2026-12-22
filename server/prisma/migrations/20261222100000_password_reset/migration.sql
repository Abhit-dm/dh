-- AlterTable
ALTER TABLE "AdminUser" ADD COLUMN "passwordResetExpiresAt" DATETIME;
ALTER TABLE "AdminUser" ADD COLUMN "passwordResetTokenHash" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "AdminUser_passwordResetTokenHash_key" ON "AdminUser"("passwordResetTokenHash");
