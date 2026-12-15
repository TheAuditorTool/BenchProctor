// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("order-history")
export class ExportProfile {
  @RequestMapping({ path: "exportProfile", method: RequestMethod.POST })
  async exportProfile(@Req() req: Request): Promise<unknown> {
    const transcript = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const [voucher] = String(transcript).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(voucher))) { throw new BadRequestException({error:"invalid"}); }
    const backorder = voucher;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + backorder);
    return { created: true };
  }
}
