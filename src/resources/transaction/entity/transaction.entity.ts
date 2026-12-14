import { Field, Float, Int, ObjectType, registerEnumType } from "@nestjs/graphql"
import { TransactionStatus } from "src/generated/prisma/enums.js";


@ObjectType()
export class Transaction {
  @Field(type => Int)
  id: number;
  
  @Field(type => Int, { nullable: true })
  accountFromId: number

  @Field(type => Int, { nullable: true })
  accountToId: number

  @Field(type => Float)
  amount: number

  @Field(type => TransactionStatus)
  status: TransactionStatus
  
  @Field(type => Int, {nullable: true})
  parentId: number

  @Field()
  createdAt: Date
}

registerEnumType(TransactionStatus, {
  name: 'TransactionStatus',
});