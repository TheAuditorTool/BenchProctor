// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller()
export class FormatPolicy {
  @RequestMapping({ path: "artifact-store/formatPolicy", method: RequestMethod.POST })
  async formatPolicy(@Req() req: Request): Promise<unknown> {
    const synopsis = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const [citation] = String(synopsis).split(',');
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + citation + "'");
    return { created: true };
  }
}
