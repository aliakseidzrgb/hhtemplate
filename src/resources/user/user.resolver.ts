import { Args, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { UserService } from "./user.service.js";
import { UserInput } from "./dto/user.dto.js";
import { User } from "./entities/user.entity.js";
import { MonthlyStatEntity } from "./entities/montlyStat.entity.js";

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => User, { name: 'user' })
  async getUser(@Args('user') user: UserInput) {
    const u =  await this.userService.user(user.name);
    console.log(u)
    return u
  }

  @ResolveField(() => [MonthlyStatEntity], )
  async monthlyStats(@Parent() user: User) {
    const { id } = user;
    return await this.userService.getMonthlyStats(id);
  }
}