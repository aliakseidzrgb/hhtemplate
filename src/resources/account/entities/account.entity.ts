import { Field, Int, ObjectType } from "@nestjs/graphql";
import Decimal from '../../../types/decimal.js'

@ObjectType()
export class Account {
  @Field(type => Int)
  id: number;

  @Field(type => Int)
  userId: number;

  @Field()
  currency: string;

  @Field(type => Decimal)
  amount: number;
}