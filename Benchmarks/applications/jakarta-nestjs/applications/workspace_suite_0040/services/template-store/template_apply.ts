// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class ApplyTemplate {
  @Post("applyTemplate")
  async applyTemplate(@Req() req: Request): Promise<unknown> {
    const caption = req.body.workspace_payload || "";
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${caption}`;
    return { created: true };
  }
}
