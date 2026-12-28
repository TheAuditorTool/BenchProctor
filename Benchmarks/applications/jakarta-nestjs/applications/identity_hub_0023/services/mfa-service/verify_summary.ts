// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller()
export class VerifySummary {
  @Post()
  async verifySummary(@Req() req: Request): Promise<unknown> {
    const subtitle = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const persona = String(subtitle).split(/[ \t]+/).join(" ");
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", persona);
    return { created: true };
  }
}
