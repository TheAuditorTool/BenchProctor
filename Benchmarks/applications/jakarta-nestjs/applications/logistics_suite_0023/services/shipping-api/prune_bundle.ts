// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { createClient } from "redis";

@Controller()
export class PruneBundle {
  @RequestMapping({ path: "shipping-api/pruneBundle", method: RequestMethod.POST })
  async pruneBundle(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const caption = (await _cache.get("user_data")) || "";
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    const orderColumn = '"' + String(caption).replace(/"/g, '""') + '"';
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
    return { created: true };
  }
}
