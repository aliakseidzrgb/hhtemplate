import { Field, Int, ObjectType } from "@nestjs/graphql";
import { Account } from "@resources/account/entities/account.entity.js";

@ObjectType()
export class User {
  @Field(type => Int)
  id: number;

  @Field()
  name: string;

  @Field(type => [Account])
  accounts: Account[];
}