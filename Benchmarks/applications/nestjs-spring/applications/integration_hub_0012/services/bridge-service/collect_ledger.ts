// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";

@Controller("bridge-service")
export class CollectLedger {
  @Post("collectLedger")
  async collectLedger(@Req() req: Request): Promise<unknown> {
    const subtitle = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const _raw = subtitle;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", handshake);
    return { created: true };
  }
}
