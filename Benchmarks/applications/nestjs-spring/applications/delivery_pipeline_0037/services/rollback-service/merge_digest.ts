// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("rollback-service")
export class MergeDigest {
  @Post("mergeDigest")
  async mergeDigest(@Req() req: Request): Promise<unknown> {
    const synopsis = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const transform = (v: string): string => v.trim();
    const summary: string = transform(synopsis);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    const orderColumn = '"' + String(summary).replace(/"/g, '""') + '"';
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
    return { created: true };
  }
}
