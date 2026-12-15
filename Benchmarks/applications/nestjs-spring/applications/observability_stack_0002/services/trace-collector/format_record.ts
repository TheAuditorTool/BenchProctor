// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller()
export class FormatRecord {
  @Post()
  async formatRecord(@Req() req: Request): Promise<unknown> {
    const headline = (req.body.payload as string) || "";
    const cohort = String(headline).replace(/\u0000/g, "");
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + cohort + "'");
    return { created: true };
  }
}
