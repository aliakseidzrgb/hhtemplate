import { Resolver } from "@nestjs/graphql";
import { AccountService } from "./account.service.js";

@Resolver()
export class AccountResolver {
  constructor(private readonly accountService: AccountService) {}
}