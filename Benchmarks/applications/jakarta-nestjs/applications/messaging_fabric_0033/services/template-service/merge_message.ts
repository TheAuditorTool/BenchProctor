// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { PrismaClient } from "@prisma/client";

@Controller()
export class MergeMessage {
  @RequestMapping({ path: "template-service/mergeMessage", method: RequestMethod.POST })
  async mergeMessage(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _raw = headline;
    const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + bulletin + "'");
    return { created: true };
  }
}
