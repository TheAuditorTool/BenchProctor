// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller()
export class ResolveProfile {
  @Post()
  async resolveProfile(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.field as string) || "";
    const remittance = decodeURIComponent(phrase);
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + remittance + "'");
    return { created: true };
  }
}
