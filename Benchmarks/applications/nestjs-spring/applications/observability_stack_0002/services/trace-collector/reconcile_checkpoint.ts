// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller()
export class ReconcileCheckpoint {
  @Post()
  async reconcileCheckpoint(@Req() req: Request): Promise<unknown> {
    const headline = process.env.TELEMETRY_INPUT_0002 || "";
    const transform = (v: string): string => v.trim();
    const cohort: string = transform(headline);
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(cohort)) { throw new BadRequestException({error:"invalid"}); }
    const gauge = cohort;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + gauge + "'");
    return { created: true };
  }
}
