// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("template-store")
export class FetchSchedule {
  @Post("fetchSchedule")
  async fetchSchedule(@Req() req: Request): Promise<unknown> {
    const tagline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(tagline);
    const memo: string = readInput();
    const _coerced = parseInt(String(memo), 10);
    const note = _coerced;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + note + "'");
    return { created: true };
  }
}
