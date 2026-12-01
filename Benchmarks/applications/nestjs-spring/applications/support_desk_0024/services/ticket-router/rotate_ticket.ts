// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller("ticket-router")
export class RotateTicket {
  @Post("rotateTicket")
  async rotateTicket(@Req() req: Request): Promise<unknown> {
    const summary = (req.body?.payload as string) || "";
    let grievance;
    try { grievance = JSON.parse(summary).value || ""; }
    catch (e) { grievance = String(summary); }
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + grievance + "'");
    return { created: true };
  }
}
