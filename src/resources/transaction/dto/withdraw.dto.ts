import { Field, InputType } from "@nestjs/graphql";
import { IsInt, IsNotEmpty, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

@InputType()
export class WithdrawInput {
  @Field()
  @IsInt()
  @Min(1)
  @Max(1000000)
  amount: number;

  @Field()
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(3)
  currency: string;

  @Field()
  @IsInt()
  @Min(1)
  @Max(2**53 - 1)
  accountFromId: number;
}