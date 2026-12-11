import { Field, InputType } from "@nestjs/graphql";
import { IsInt, IsNotEmpty, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

@InputType()
export class TransferInput {
  @Field()
  amount: number;

  @Field()
  @IsInt()
  @Min(0)
  @Max(2**53 - 1)
  accountFromId: number;

  @Field()
  @IsInt()
  @Min(0)
  @Max(2**53 - 1)
  accountToId: number;
}