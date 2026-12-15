// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller()
export class AuditTrace {
  @RequestMapping({ path: "sampling-config/auditTrace", method: RequestMethod.POST })
  async auditTrace(@Req() req: Request): Promise<unknown> {
    const tagline = fs.readFileSync("/tmp/data", "utf8");
    const [gauge] = String(tagline).split(',');
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(gauge)) { throw new BadRequestException({error:"invalid"}); }
    const cohort = gauge;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + cohort + "'");
    return { created: true };
  }
}
