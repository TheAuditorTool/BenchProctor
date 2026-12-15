// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller()
export class SummarizeThreshold {
  @RequestMapping({ path: "ticket-router/summarizeThreshold", method: RequestMethod.POST })
  async summarizeThreshold(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.SUPPORT_INPUT_0037 || "";
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(tagline);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + inquiry + "'");
    return { created: true };
  }
}
