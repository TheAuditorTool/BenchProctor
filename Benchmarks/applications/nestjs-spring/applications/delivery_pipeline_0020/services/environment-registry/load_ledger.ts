// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { escapeIdentifier } from "pg";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class LoadLedger {
  @Post("loadLedger")
  async loadLedger(@Req() req: Request): Promise<unknown> {
    const summary = (req.body.payload as string) || "";
    const tokens = String(summary).split(',').filter((t) => t.length > 0);
    const notice = tokens.join(' ');
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users ORDER BY " + escapeIdentifier(String(notice)));
    return { created: true };
  }
}
