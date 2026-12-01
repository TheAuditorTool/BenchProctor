// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("workspace-api")
export class VerifyComment {
  @Post("verifyComment")
  async verifyComment(@Req() req: Request): Promise<unknown> {
    const citation = (req.cookies?.session_token as string) || "";
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(citation)) { throw new BadRequestException({error:"invalid"}); }
    const caption = citation;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + caption + "'");
    return { created: true };
  }
}
