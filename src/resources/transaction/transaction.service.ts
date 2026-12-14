import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "@prisma-service/prisma.service.js";
import { TransferInput } from "./dto/transfer.dto.js";
import { Prisma, Account, TransactionStatus } from "@prisma/client/client.js";
import { TopUpInput } from "./dto/toUp.dto.js";
import { WithdrawInput } from "./dto/withdraw.dto.js";

@Injectable()
export class TransactionService {
  constructor(private readonly prismaService: PrismaService) {}

  getAccountById(id: number) {
    return this.prismaService.account.findUnique({
      where: { id },
    });
  }

  async topUp(input: TopUpInput) {
    const { amount, accountToId: accountToId, currency } = input;

    const targetAcc = await this.getAccountById(accountToId);

    if (!targetAcc) {
      throw new NotFoundException("Account not found");
    }

    if (targetAcc.currency !== currency) {
      throw new BadRequestException("Currency mismatch");
    }

    return this.prismaService.$transaction(async (tx) => {
      await tx.account.update({
        where: { id: accountToId },
        data: {
          balance: { increment: amount },
        },
      });

      return await tx.transaction.create({
        data: {
          amount,
          status: TransactionStatus.COMPLETED,
          accountTo: {
            connect: {
              id: accountToId
            }
          },
        },
      });
    });
  }

  async transfer(input: TransferInput) {
    const { accountFromId, accountToId, amount } = input;

    const [accountFrom, accountTo] = await Promise.all([
      this.getAccountById(accountFromId),
      this.getAccountById(accountToId)
    ]);

    this.checkWallets(accountFrom, accountTo, amount);

    return this.prismaService.$transaction(async (prisma) => {
      await prisma.account.update({
        where: { id: accountFromId },
        data: {
          balance: { decrement: amount },
        },
      });

      await prisma.account.update({
        where: { id: accountToId },
        data: {
          balance: { increment: amount },
        },
      });

      return await prisma.transaction.create({
        data: {
          accountFrom: {
            connect: {
              id: accountFromId
            }
          },
          accountTo: {
            connect: {
              id: accountToId
            }
          },
          amount,
          status: TransactionStatus.COMPLETED,
          isSelfTransfer: accountFromId === accountToId,
        },
      });
    })
  }

  async withdraw(input: WithdrawInput) {
    const { amount, accountFromId } = input;

    const accountFrom = await this.getAccountById(accountFromId);

    if (!accountFrom) {
      throw new NotFoundException("Account not found");
    }

    if (accountFrom.currency !== input.currency) {
      throw new BadRequestException("Currency mismatch");
    }

    if (accountFrom.balance.lt(Prisma.Decimal(amount))) {
      throw new BadRequestException('Isufficient Balance')
    }

    return this.prismaService.$transaction(async (tx) => {
      await tx.account.update({
        where: { id: accountFromId },
        data: {
          balance: { decrement: amount },
        },
      });

      return await tx.transaction.create({
        data: {
          accountFrom: {
            connect: {
              id: accountFromId
            }
          },
          amount,
          status: TransactionStatus.COMPLETED,
        },
      });
    });
  }

  private checkWallets(accountFrom: Account | null, accountTo: Account | null, amount: number) {
    if (!accountTo?.currency) {
      throw new NotFoundException("Invalid target account");
    }

    if (!accountFrom?.currency) {
      throw new NotFoundException("Invalid source account");
    }

    if (accountFrom?.currency !== accountTo?.currency) {
      throw new BadRequestException("Accounts must have the same currency");
    }

    if (Prisma.Decimal(accountFrom.balance).lt(Prisma.Decimal(amount))) {
      throw new BadRequestException("Insufficient funds"); // junk check this should be done on db level but as i can see we have negative amounts there
    }
  }
}