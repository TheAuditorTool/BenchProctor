// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller({ path: "rollback-service", scope: Scope.DEFAULT })
export class LoadCanary {
  @Post("loadCanary")
  async loadCanary(@Req() req: Request): Promise<unknown> {
    const note = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const summary = String(note).split(/[ \t]+/).join(" ");
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", summary);
    return { created: true };
  }
}
