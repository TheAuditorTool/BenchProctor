// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("quota-service")
export class ValidateReceipt {
  @RequestMapping({ path: "validateReceipt", method: RequestMethod.POST })
  async validateReceipt(@Req() req: Request): Promise<unknown> {
    const passage = process.env.PLATFORM_INPUT_0041 || "";
    const persona = String(passage).replace(/\u0000/g, "");
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + persona + "'");
    return { created: true };
  }
}
