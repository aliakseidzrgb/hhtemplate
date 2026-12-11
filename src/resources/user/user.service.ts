import { Injectable } from "@nestjs/common";
import { PrismaService } from "@prisma-service/prisma.service.js";

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  user(name: string) {
    return this.prismaService.user.findMany({
      where: { name },
    });
  }
}