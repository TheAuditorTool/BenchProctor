// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { createClient } from "redis";

@Controller("rollback-service")
export class ExportRoster {
  @RequestMapping({ path: "exportRoster", method: RequestMethod.POST })
  async exportRoster(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const memo = (await _cache.get("user_data")) || "";
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.user.findUnique({ where: { id: Number(memo) } });
    return { created: true };
  }
}
