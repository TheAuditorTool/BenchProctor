// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller({ path: "attachment-store", scope: Scope.DEFAULT })
export class CollectPolicy {
  @Post("collectPolicy")
  async collectPolicy(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.SUPPORT_INPUT_0033 || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const inquiry: string = normalize(tagline);
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(inquiry)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = inquiry;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + grievance + "'");
    return { created: true };
  }
}
