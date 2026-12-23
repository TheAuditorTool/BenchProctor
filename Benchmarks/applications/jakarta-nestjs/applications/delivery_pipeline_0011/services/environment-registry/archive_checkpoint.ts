// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class ArchiveCheckpoint {
  @Post("archiveCheckpoint")
  async archiveCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const phrase = passage != null ? passage : '';
    const caption = parseInt(String(phrase), 10);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + caption + "'");
    return { created: true };
  }
}
