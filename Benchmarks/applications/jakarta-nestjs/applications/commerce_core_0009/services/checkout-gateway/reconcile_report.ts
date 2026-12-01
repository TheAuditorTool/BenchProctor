// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller("checkout-gateway")
export class ReconcileReport {
  @Post("reconcileReport")
  async reconcileReport(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body as string) || "";
    const backorder = Buffer.from(paragraph, "utf-8").toString();
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    const orderColumn = '"' + String(backorder).replace(/"/g, '""') + '"';
    await User.findAll({ order: _sequelize.literal(orderColumn) });
    return { created: true };
  }
}
