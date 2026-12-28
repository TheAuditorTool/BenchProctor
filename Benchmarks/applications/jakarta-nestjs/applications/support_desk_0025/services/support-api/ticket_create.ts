// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller("support-api")
export class CreateTicket {
  @Post("createTicket")
  async createTicket(@Req() req: Request): Promise<unknown> {
    const phrase = req.body.support_payload || "";
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${phrase}`;
    return { created: true };
  }
}
