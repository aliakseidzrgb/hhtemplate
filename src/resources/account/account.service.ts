import { Injectable } from "@nestjs/common";
import { PrismaService } from "@prisma-service/prisma.service.js";

@Injectable()
export class AccountService {
  constructor(private readonly prismaService: PrismaService) {}

  user(name: string) {
  }
}