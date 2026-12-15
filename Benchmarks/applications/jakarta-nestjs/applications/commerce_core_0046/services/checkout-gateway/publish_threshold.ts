// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";
import * as joi from "joi";

@Controller()
export class PublishThreshold {
  @Post()
  async publishThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const voucher = Buffer.from(transcript, "hex").toString();
    const _coerced = parseInt(String(voucher), 10);
    const backorder = _coerced;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + backorder + "'") });
    return { created: true };
  }
}
