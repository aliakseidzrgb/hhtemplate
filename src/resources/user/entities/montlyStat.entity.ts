import { Field, Int, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class MonthlyStatEntity {
  @Field(type => Int)
  year: number;

  @Field(type => Int)
  month: number;

  @Field()
  currency: string

  @Field()
  income: string

  @Field()
  expenses: string

  @Field(() => Int)
  count: number;
}