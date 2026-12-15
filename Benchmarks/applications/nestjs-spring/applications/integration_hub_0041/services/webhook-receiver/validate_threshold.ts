// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";
import * as joi from "joi";

@Controller()
export class ValidateThreshold {
  @Post()
  async validateThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const _raw = synopsis;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: handshake } });
    return { created: true };
  }
}
