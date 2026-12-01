// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller("alert-router")
export class ValidateHeader {
  @Post("validateHeader")
  async validateHeader(@Req() req: Request): Promise<unknown> {
    const caption = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const [gauge] = String(caption).split(',');
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(gauge)) { throw new BadRequestException({error:"invalid"}); }
    const cohort = gauge;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + cohort + "'") });
    return { created: true };
  }
}
