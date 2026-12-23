// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("retry-service")
export class CompactSnapshot {
  @Post("compactSnapshot")
  async compactSnapshot(@Req() req: Request): Promise<unknown> {
    const blurb = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const tokens = String(blurb).split(',').filter((t) => t.length > 0);
    const handshake = tokens.join(' ');
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + handshake + "'");
    return { created: true };
  }
}
