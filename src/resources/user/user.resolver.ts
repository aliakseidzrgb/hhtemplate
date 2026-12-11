import { Args, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { UserService } from "./user.service.js";
import { UserInput } from "./dto/user.dto.js";
import { User } from "./entities/user.entity.js";
import { MonthlyStat } from "./entities/montlyStat.entity.js";

@Resolver()
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => User)
  async getUser(@Args('user') user: UserInput) {
    return await this.userService.user(user.name);
  }

  @ResolveField('monthlyStats', () => [MonthlyStat])
  async getMonthlyStats(@Parent() user: User) {
    const { id } = user;
    return await this.userService.getMonthlyStats(id);
  }
}