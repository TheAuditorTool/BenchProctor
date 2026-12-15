// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import * as joi from "joi";

@Controller("deploy-service")
export class RunDeploy {
  @RequestMapping({ path: "runDeploy", method: RequestMethod.POST })
  async runDeploy(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.delivery_payload || "";
    const blurb = joi.string().validate(requestValue).value;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
    await _prisma.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + blurb + "'");
    return { created: true };
  }
}
