// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";
import * as joi from "joi";

@Controller()
export class FormatConfig {
  @RequestMapping({ path: "syndication-feed/formatConfig", method: RequestMethod.POST })
  async formatConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const tokens = String(subject).split(',').filter((t) => t.length > 0);
    const byline = tokens.join(' ');
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + byline + "'") });
    return { created: true };
  }
}
