// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("order-history")
export class LoadReceipt {
  @Post("loadReceipt")
  async loadReceipt(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.query.id as string) || "";
    const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
    const backorder = tokens.join(' ');
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + backorder + "'");
    return { created: true };
  }
}
