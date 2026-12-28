// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class NormalizeSnapshot {
  @Post()
  async normalizeSnapshot(@Req() req: Request): Promise<unknown> {
    const remark = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const montage = String(remark).replace(/\u0000/g, "");
    const rendition = parseInt(String(montage), 10);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + rendition + "'") });
    return { created: true };
  }
}
