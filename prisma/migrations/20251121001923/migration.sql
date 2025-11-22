/*
  Warnings:

  - You are about to drop the column `nickname` on the `users` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'PROVIDER', 'ASSISTANT');

-- DropIndex
DROP INDEX "users_nickname_key";

-- AlterTable
ALTER TABLE "users" DROP COLUMN "nickname",
ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'PROVIDER';
