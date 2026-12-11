/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `users` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "accounts" ADD COLUMN     "amount" DECIMAL(15,6) NOT NULL DEFAULT 0.00;

-- AlterTable
ALTER TABLE "transactions" ADD COLUMN     "is_self_transfer" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX "users_name_key" ON "users"("name");

WITH ids AS (
    SELECT t.id
    FROM transactions t
    LEFT JOIN accounts af ON t.account_from = af.id
    LEFT JOIN accounts at ON t.account_to = at.id
    WHERE at.user_id = af.user_id
)
UPDATE transactions t
SET is_self_transfer = TRUE
FROM ids
WHERE t.id = ids.id;