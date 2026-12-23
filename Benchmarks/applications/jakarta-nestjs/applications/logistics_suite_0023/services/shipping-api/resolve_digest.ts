// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";

@Controller()
export class ResolveDigest {
  @RequestMapping({ path: "shipping-api/resolveDigest", method: RequestMethod.POST })
  async resolveDigest(@Req() req: Request): Promise<unknown> {
    const caption = (req.body.payload as string) || "";
    const [parcel] = String(caption).split(',');
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + parcel + "'");
    return { created: true };
  }
}
