// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller({ path: "deploy-service", scope: Scope.DEFAULT })
export class ExportSummary {
  @Post("exportSummary")
  async exportSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const summary = nodeUtil.format("%s", note);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", summary);
    return { created: true };
  }
}
