// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import * as joi from "joi";

@Controller("support-api")
export class SummarizeIndex {
  @Post("summarizeIndex")
  async summarizeIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const grievance = decodeURIComponent(heading);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", grievance);
    return { created: true };
  }
}
