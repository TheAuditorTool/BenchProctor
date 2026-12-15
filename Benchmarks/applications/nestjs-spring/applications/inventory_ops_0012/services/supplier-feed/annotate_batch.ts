// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller()
export class AnnotateBatch {
  @Post()
  async annotateBatch(@Req() req: Request): Promise<unknown> {
    const phrase = process.env.INVENTORY_INPUT_0012 || "";
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(phrase);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    const orderColumn = '"' + String(backorder).replace(/"/g, '""') + '"';
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
    return { created: true };
  }
}
