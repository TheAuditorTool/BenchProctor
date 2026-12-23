// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { PrismaClient } from "@prisma/client";

@Controller("delivery-service")
export class PruneDigest {
  @Post("pruneDigest")
  async pruneDigest(@Req() req: Request): Promise<unknown> {
    const summary = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const bulletin = nodeUtil.format("%s", summary);
    const notice = parseInt(String(bulletin), 10);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + notice + "'");
    return { created: true };
  }
}
