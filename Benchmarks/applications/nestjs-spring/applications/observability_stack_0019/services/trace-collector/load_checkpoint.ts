// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { PrismaClient } from "@prisma/client";

@Controller("trace-collector")
export class LoadCheckpoint {
  @RequestMapping({ path: "loadCheckpoint", method: RequestMethod.POST })
  async loadCheckpoint(@Req() req: Request): Promise<unknown> {
    const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const [cohort] = String(heading).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(cohort))) { throw new BadRequestException({error:"invalid"}); }
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + cohort);
    return { created: true };
  }
}
