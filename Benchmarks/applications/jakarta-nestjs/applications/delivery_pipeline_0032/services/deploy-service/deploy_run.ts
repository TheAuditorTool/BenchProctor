// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as joi from "joi";

@Controller({ path: "deploy-service", scope: Scope.DEFAULT })
export class RunDeploy {
  @Post("runDeploy")
  async runDeploy(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.delivery_payload || "";
    const remark = joi.string().validate(requestValue).value;
    const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
    await _prisma.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + remark + "'");
    return { created: true };
  }
}
