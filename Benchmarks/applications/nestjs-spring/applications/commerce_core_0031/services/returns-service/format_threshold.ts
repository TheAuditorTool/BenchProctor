// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";
import { createClient } from "redis";

@Controller("returns-service")
export class FormatThreshold {
  @Post("formatThreshold")
  async formatThreshold(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const remark = (await _cache.get("user_data")) || "";
    const parts: string[] = [];
    for (const token of String(remark).split(',')) { parts.push(token); }
    const voucher: string = parts.join(',');
    const _coerced = parseInt(String(voucher), 10);
    const backorder = _coerced;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + backorder + "'") });
    return { created: true };
  }
}
