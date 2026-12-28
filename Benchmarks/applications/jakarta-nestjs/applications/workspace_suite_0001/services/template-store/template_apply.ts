// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as joi from "joi";

@Controller()
export class ApplyTemplate {
  @RequestMapping({ path: "template-store/applyTemplate", method: RequestMethod.POST })
  async applyTemplate(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.workspace_payload || "";
    const subject = joi.string().validate(requestValue).value;
    const blurb = parseInt(String(subject), 10);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + blurb + "'");
    return { created: true };
  }
}
