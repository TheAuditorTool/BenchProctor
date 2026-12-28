// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller()
export class EnrichBundle {
  @RequestMapping({ path: "sampling-config/enrichBundle", method: RequestMethod.POST })
  async enrichBundle(@Req() req: Request): Promise<unknown> {
    const heading = (req.body.field as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(heading).split("\n").forEach(collect);
    const cohort: string = lines.join("\n");
    const gauge = parseInt(String(cohort), 10);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + gauge + "'");
    return { created: true };
  }
}
