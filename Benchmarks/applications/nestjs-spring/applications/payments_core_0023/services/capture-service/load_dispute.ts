// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as joi from "joi";

@Controller()
export class LoadDispute {
  @Post()
  async loadDispute(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const disbursement = Buffer.from(headline, "hex").toString();
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(disbursement)) { throw new BadRequestException({error:"invalid"}); }
    const ledger = disbursement;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + ledger + "'");
    return { created: true };
  }
}
