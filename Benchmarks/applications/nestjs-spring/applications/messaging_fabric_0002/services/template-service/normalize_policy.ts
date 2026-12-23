// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller()
export class NormalizePolicy {
  @Post()
  async normalizePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const bulletin = `${phrase}`;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + bulletin + "'");
    return { created: true };
  }
}
