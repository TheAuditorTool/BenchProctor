// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as joi from "joi";

@Controller("quota-service")
export class ReconcilePolicy {
  @RequestMapping({ path: "reconcilePolicy", method: RequestMethod.POST })
  async reconcilePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const tokens = String(passage).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    const handshake = parseInt(String(persona), 10);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + handshake + "'");
    return { created: true };
  }
}
