// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { PrismaClient } from "@prisma/client";

@Controller()
export class CollectHeader {
  @Post()
  async collectHeader(@Req() req: Request): Promise<unknown> {
    const paragraph = fs.readFileSync("/tmp/data", "utf8");
    const backorder = nodeUtil.format("%s", paragraph);
    const voucher = parseInt(String(backorder), 10);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + voucher + "'");
    return { created: true };
  }
}
