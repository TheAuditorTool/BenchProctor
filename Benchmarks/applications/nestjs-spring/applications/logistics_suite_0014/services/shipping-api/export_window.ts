// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import * as joi from "joi";

@Controller("shipping-api")
export class ExportWindow {
  @Post("exportWindow")
  async exportWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const tokens = String(transcript).split(',').filter((t) => t.length > 0);
    const parcel = tokens.join(' ');
    if (!/^(asc|desc|name|created)$/.test(String(parcel))) { throw new BadRequestException({error:"invalid"}); }
    const consignment = parcel;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + consignment);
    return { created: true };
  }
}
