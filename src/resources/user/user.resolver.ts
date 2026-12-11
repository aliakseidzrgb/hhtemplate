import { Args, Query, Resolver } from "@nestjs/graphql";
import { UserService } from "./user.service.js";
import { UserInput } from "./dto/user.dto.js";
import { User } from "./entities/user.entity.js";

@Resolver()
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [User])
  async user(@Args('user') user: UserInput) {
    return await this.userService.user(user.name);
  }
}