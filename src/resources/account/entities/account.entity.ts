import { Field, Int, ObjectType } from "@nestjs/graphql";
import Decimal from '../../../types/decimal.js'
import { Transaction } from "@resources/transaction/entity/transaction.entity.js";

@ObjectType()
export class Account {
  @Field(type => Int)
  id: number;

  @Field(type => Int)
  userId: number;

  @Field()
  currency: string;

  @Field({ nullable: true, defaultValue: 0 })
  amount: string;

  @Field(type => [Transaction])
  outgoing: Transaction[];
}