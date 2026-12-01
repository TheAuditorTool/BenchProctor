// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { PrismaClient } from "@prisma/client";

@Controller("environment-registry")
export class LoadArtifact {
  @Post("loadArtifact")
  async loadArtifact(@Req() req: Request): Promise<unknown> {
    const synopsis = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const citation = synopsis != null ? synopsis : '';
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + citation + "'");
    return { created: true };
  }
}
