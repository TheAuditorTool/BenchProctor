// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { PrismaClient } from "@prisma/client";

@Controller()
export class CompactSignature {
  @RequestMapping({ path: "convert-service/compactSignature", method: RequestMethod.POST })
  async compactSignature(@Req() req: Request): Promise<unknown> {
    const note = fs.readFileSync("/tmp/data", "utf8");
    const transform = (v: string): string => v.trim();
    const addendum: string = transform(note);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", addendum);
    return { created: true };
  }
}
