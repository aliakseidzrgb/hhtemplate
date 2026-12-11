import { Injectable } from "@nestjs/common";
import { PrismaService } from "@prisma-service/prisma.service.js";

@Injectable()
export class TransactionService {
  constructor(private readonly prismaService: PrismaService) {}

}