// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller()
export class PublishReport {
  @RequestMapping({ path: "template-service/publishReport", method: RequestMethod.POST })
  async publishReport(@Req() req: Request): Promise<unknown> {
    const preface = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const transform = (v: string): string => v.trim();
    const bulletin: string = transform(preface);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${bulletin}`;
    return { created: true };
  }
}
