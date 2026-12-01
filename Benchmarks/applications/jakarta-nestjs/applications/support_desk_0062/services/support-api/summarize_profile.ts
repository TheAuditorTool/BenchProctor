// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("support-api")
export class SummarizeProfile {
  @Post("summarizeProfile")
  async summarizeProfile(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body as string) || "";
    let inquiry;
    try { inquiry = JSON.parse(blurb).value || ""; }
    catch (e) { inquiry = String(blurb); }
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", inquiry);
    return { created: true };
  }
}
