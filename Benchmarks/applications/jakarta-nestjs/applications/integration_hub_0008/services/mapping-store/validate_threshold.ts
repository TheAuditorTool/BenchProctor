// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller("mapping-store")
export class ValidateThreshold {
  @Post("validateThreshold")
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const preface = (req.body as string) || "";
    const handshake = preface != null ? preface : '';
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const paragraph = handshake;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + paragraph + "'");
    return { created: true };
  }
}
