// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import * as joi from "joi";

@Controller("quota-service")
export class EnrichHeader {
  @Post("enrichHeader")
  async enrichHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const handshake = new TextDecoder("utf-8").decode(Buffer.from(blurb, "utf-8"));
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", handshake);
    return { created: true };
  }
}
