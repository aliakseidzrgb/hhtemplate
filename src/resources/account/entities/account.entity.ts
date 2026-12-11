import { Field, Int, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class Account {
  @Field(type => Int)
  id: number;

  @Field(type => Int)
  userId: number;

  @Field()
  currency: string;
}