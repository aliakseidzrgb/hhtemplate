import { Field, Int, ObjectType } from "@nestjs/graphql";
import Decimal from '../../../types/decimal.js'

@ObjectType()
export class MonthlyStat {
  @Field(type => Int)
  year: number;

  @Field(type => Int)
  month: number;

  @Field()
  currency: string

  @Field(type => Int)
  income: number;

  @Field(type => Int)
  expenses: number;

  @Field(type => Int)
  count: number;
}