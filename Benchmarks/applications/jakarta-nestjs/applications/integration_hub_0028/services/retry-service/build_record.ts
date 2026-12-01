// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller("retry-service")
export class BuildRecord {
  @Post("buildRecord/:id")
  async buildRecord(@Req() req: Request): Promise<unknown> {
    const memo = (req.params.id as string) || "";
    const handshake = decodeURIComponent(memo);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    const orderColumn = '"' + String(handshake).replace(/"/g, '""') + '"';
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
    return { created: true };
  }
}
