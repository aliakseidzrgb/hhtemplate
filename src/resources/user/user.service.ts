import { Injectable } from "@nestjs/common";
import { PrismaService } from "@prisma-service/prisma.service.js";
import { TransactionStatus, User } from "@prisma/client/client.js";
import { MonthStatType } from "./types/month.type.js";

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  user(name: string) {
    return this.prismaService.user.findUnique({
      where: { name },
      include: {
        accounts: {
          include: {
            outgoing: {
              select: {
                amount: true,
                created_at: true,
              }
            },
          }
        }
      }
    });
  }

  

  getMonthlyStats(id: User['id']): Promise<MonthStatType> {
    return this.prismaService.$queryRaw`
      WITH user_transactions AS (
        SELECT
            u.id AS user_id,
            a.currency,
            a.amount AS account_amount,
            t1.id AS transaction_id,
            t1.amount AS t_expenses,
            0 AS t_income,
            date_part('year', t1.created_at) as year,
            date_part('month', t1.created_at) as month
        FROM accounts a
        JOIN users u ON u.id = a.user_id
        JOIN transactions t1 ON t1.account_from = a.id
        WHERE u.id = ${id}
          AND t1.status != ${TransactionStatus.FAILED}
          AND t1.is_self_transfer != true

        UNION ALL

        SELECT
            u.id AS user_id,
            a.currency,
            a.amount AS account_amount,
            t2.id AS transaction_id,
            0 AS t_expenses,
            t2.amount AS t_income,
            date_part('year', t2.created_at) as year,
            date_part('month', t2.created_at) as month
        FROM accounts a
        JOIN users u ON u.id = a.user_id
        JOIN transactions t2 ON t2.account_to = a.id
        WHERE u.id = ${id}
          AND t2.status = ${TransactionStatus.COMPLETED}
          AND t2.is_self_transfer != true
      )
    
      SELECT
          currency,
          year,
          month,
          SUM(t_expenses) AS expenses,
          SUM(t_income) AS income,
          count(*)
      FROM user_transactions
      GROUP BY user_id, currency, year, month;
    `;
  }
}