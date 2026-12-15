// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { PrismaClient } from "@prisma/client";

@Controller("shipping-api")
export class VerifyShipment {
  @Post("verifyShipment")
  async verifyShipment(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.field as string) || "";
    const parcel = nodeUtil.format("%s", transcript);
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + parcel + "'");
    return { created: true };
  }
}
