// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller()
export class ValidateSummary {
  @Post()
  async validateSummary(@Req() req: Request): Promise<unknown> {
    const citation = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    let dunning;
    try { dunning = JSON.parse(citation).value || ""; }
    catch (e) { dunning = String(citation); }
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    const orderColumn = '"' + String(dunning).replace(/"/g, '""') + '"';
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
    return { created: true };
  }
}
