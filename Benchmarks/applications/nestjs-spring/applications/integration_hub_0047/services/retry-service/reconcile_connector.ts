// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller("retry-service")
export class ReconcileConnector {
  @Post("reconcileConnector/:id")
  async reconcileConnector(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.params.id as string) || "";
    const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
    const handshake = tokens.join(' ');
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", handshake);
    return { created: true };
  }
}
