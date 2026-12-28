// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { escapeIdentifier } from "pg";

@Controller("artifact-store")
export class FormatWindow {
  @Post("formatWindow")
  async formatWindow(@Req() req: Request): Promise<unknown> {
    const synopsis = (await shared.mq.receive("app-events"));
    const _raw = synopsis;
    const summary = (_raw && _raw.length > 0) ? _raw : 'default';
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + escapeIdentifier(String(summary)));
    return { created: true };
  }
}
