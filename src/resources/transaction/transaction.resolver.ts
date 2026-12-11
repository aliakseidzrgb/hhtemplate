import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { TransactionService } from "./transaction.service.js";
import { Transaction } from "./entity/transaction.entity.js";
import { TransferInput } from "./dto/transfer.dto.js";

@Resolver()
export class TransactionResolver {
  constructor(private readonly transactionService: TransactionService) {}

    @Mutation(() => Transaction)
    async createTransaction(@Args('input') input: TransferInput) {
      return await this.transactionService.transfer(input);
    }
}