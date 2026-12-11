import { Module } from '@nestjs/common'
import { TransactionResolver } from './transaction.resolver.js';
import { TransactionService } from './transaction.service.js';

@Module({
  providers: [TransactionResolver, TransactionService],
})
export class TransactionModule {}
