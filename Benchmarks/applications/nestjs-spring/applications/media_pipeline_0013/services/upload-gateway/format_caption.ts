// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller({ path: "upload-gateway", scope: Scope.DEFAULT })
export class FormatCaption {
  @Post("formatCaption")
  async formatCaption(@Req() req: Request): Promise<unknown> {
    const synopsis = (await shared.mq.receive("app-events"));
    const parts: string[] = [];
    for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
    const montage: string = parts.join(',');
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${montage}`;
    return { created: true };
  }
}
