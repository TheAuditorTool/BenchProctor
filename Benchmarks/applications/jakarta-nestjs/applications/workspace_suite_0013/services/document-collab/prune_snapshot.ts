// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("document-collab")
export class PruneSnapshot {
  @RequestMapping({ path: "pruneSnapshot", method: RequestMethod.POST })
  async pruneSnapshot(@Req() req: Request): Promise<unknown> {
    const notice = (req.body?.field as string) || "";
    const memo = decodeURIComponent(notice);
    if (!/^(asc|desc|name|created)$/.test(String(memo))) { throw new BadRequestException({error:"invalid"}); }
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + memo);
    return { created: true };
  }
}
