-- AlterTable
ALTER TABLE "transactions" ALTER COLUMN "created_at" SET DEFAULT CURRENT_TIMESTAMP;

with operations as (
    select
        account_from as a_id
        ,0::DECIMAL(15,6) as plus
        ,sum(amount::DECIMAL(15,6)) as minus
    from transactions
    where account_from is not null
    and status != 'FAILED'
    group by account_from

    UNION ALL

    select
         account_to as a_id
         ,sum(amount::DECIMAL(15,6)) as plus
         ,0::DECIMAL(15,6) as minus
     from transactions
     where account_to is not null
     and status = 'COMPLETED'
     group by account_to
),
balances AS (
    SELECT
        a_id
        ,SUM(plus) - SUM(minus) AS balance
    FROM operations
    GROUP BY a_id
)
UPDATE accounts a
SET balance = b.balance
FROM balances b
WHERE a.id = b.a_id
