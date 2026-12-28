// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as joi from "joi";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class CollectReceipt {
  @Post("collectReceipt")
  async collectReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const disbursement = new TextDecoder("utf-8").decode(Buffer.from(notice, "utf-8"));
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${disbursement}`;
    return { created: true };
  }
}
