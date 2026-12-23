// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class FormatDigest {
  @Post()
  async formatDigest(@Req() req: Request): Promise<unknown> {
    const summary = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const addendum = String(summary).replace(/\u0000/g, "");
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    const orderColumn = '"' + String(addendum).replace(/"/g, '""') + '"';
    await User.findAll({ order: _sequelize.literal(orderColumn) });
    return { created: true };
  }
}
