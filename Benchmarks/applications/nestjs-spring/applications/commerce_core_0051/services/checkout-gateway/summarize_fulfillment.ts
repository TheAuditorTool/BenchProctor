// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller("checkout-gateway")
export class SummarizeFulfillment {
  @Post("summarizeFulfillment")
  async summarizeFulfillment(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.referer as string) || "";
    const voucher = decodeURIComponent(summary);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + voucher + "'") });
    return { created: true };
  }
}
