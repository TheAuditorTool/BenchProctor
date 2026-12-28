// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as joi from "joi";

@Controller("upload-gateway")
export class ArchiveProfile {
  @RequestMapping({ path: "archiveProfile", method: RequestMethod.POST })
  async archiveProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const rendition = phrase != null ? phrase : '';
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(rendition)) { throw new BadRequestException({error:"invalid"}); }
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + rendition + "'");
    return { created: true };
  }
}
