// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { PrismaClient } from "@prisma/client";
import { createClient } from "redis";
import { escapeIdentifier } from "pg";

@Controller()
export class EnrichConfig {
  @Post()
  async enrichConfig(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const note = (await _cache.get("user_data")) || "";
    const handshake = nodeUtil.format("%s", note);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + escapeIdentifier(String(handshake)));
    return { created: true };
  }
}
