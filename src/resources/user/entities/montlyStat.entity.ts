import { Field, Int, ObjectType } from "@nestjs/graphql";
import Decimal from "src/types/decimal.js";

@ObjectType()
export class MonthlyStatEntity {
  @Field(type => Int)
  year: number;

  @Field(type => Int)
  month: number;

  @Field()
  currency: string

  @Field(() => Decimal)
  income: typeof Decimal;

  @Field(() => Decimal)
  expenses: typeof Decimal;

  @Field(() => Int)
  count: number;
}