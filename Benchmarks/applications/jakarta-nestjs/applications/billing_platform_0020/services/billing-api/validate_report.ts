// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller()
export class ValidateReport {
  @Post()
  async validateReport(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body.field as string) || "";
    const remittance = decodeURIComponent(phrase);
    const arrears = parseInt(String(remittance), 10);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + arrears + "'");
    return { created: true };
  }
}
