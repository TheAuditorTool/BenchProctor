// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as joi from "joi";

@Controller()
export class RotateThreshold {
  @RequestMapping({ path: "redaction-service/rotateThreshold", method: RequestMethod.POST })
  async rotateThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const note = joi.string().validate(requestValue).value;
    const dossier = `${note}`;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRaw`SELECT * FROM users WHERE id = ${dossier}`;
    return { created: true };
  }
}
