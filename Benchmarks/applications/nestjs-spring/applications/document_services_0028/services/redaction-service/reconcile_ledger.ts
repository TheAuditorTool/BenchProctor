// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("redaction-service")
export class ReconcileLedger {
  @RequestMapping({ path: "reconcileLedger", method: RequestMethod.POST })
  async reconcileLedger(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const parts: string[] = [];
    for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
    const addendum: string = parts.join(',');
    const _coerced = parseInt(String(addendum), 10);
    const dossier = _coerced;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + dossier + "'");
    return { created: true };
  }
}
