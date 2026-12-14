import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { TransactionService } from "./transaction.service.js";
import { Transaction } from "./entity/transaction.entity.js";
import { TransferInput } from "./dto/transfer.dto.js";
import { TopUpInput } from "./dto/toUp.dto.js";
import { WithdrawInput } from "./dto/withdraw.dto.js";

@Resolver()
export class TransactionResolver {
  constructor(private readonly transactionService: TransactionService) {}

    @Mutation(() => Transaction)
    async topUp(@Args('topUpInput') input: TopUpInput) {
      return await this.transactionService.topUp(input);
    }

    @Mutation(() => Transaction)  
    async transfer(@Args('transferInput') input: TransferInput) {
      return await this.transactionService.transfer(input);
    }

    @Mutation(() => Transaction)
    async withdraw(@Args('withdrawInput') input: WithdrawInput) {
      return await this.transactionService.withdraw(input);
    }
}