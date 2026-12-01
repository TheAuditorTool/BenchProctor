// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller("environment-registry")
export class AuditSchedule {
  @Post("auditSchedule")
  async auditSchedule(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers.authorization as string) || "";
    const _raw = synopsis;
    const citation = (_raw && _raw.length > 0) ? _raw : 'default';
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    const orderColumn = '"' + String(citation).replace(/"/g, '""') + '"';
    await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
    return { created: true };
  }
}
