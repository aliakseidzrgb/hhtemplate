import { Module } from '@nestjs/common'
import { AccountService } from './account.service.js';

@Module({
  providers: [AccountService],
})
export class AccountModule {}