// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("upload-gateway")
export class LoadSnapshot {
  @Post("loadSnapshot")
  async loadSnapshot(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.authorization as string) || "";
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { parts.push(token); }
    const montage: string = parts.join(',');
    const _coerced = parseInt(String(montage), 10);
    const rendition = _coerced;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + rendition + "'");
    return { created: true };
  }
}
