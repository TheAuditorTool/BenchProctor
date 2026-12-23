// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Controller()
export class VerifyManifest {
  @RequestMapping({ path: "redaction-service/verifyManifest", method: RequestMethod.POST })
  async verifyManifest(@Req() req: Request): Promise<unknown> {
    const note = process.env.DOCUMENTS_INPUT_0021 || "";
    const dossier = nodeUtil.format("%s", note);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + dossier + "'");
    return { created: true };
  }
}
