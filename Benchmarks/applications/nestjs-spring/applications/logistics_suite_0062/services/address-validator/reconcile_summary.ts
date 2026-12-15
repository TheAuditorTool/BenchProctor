// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class ReconcileSummary {
  @RequestMapping({ path: "address-validator/reconcileSummary", method: RequestMethod.POST })
  async reconcileSummary(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.SHIPPING_INPUT_0062 || "";
    const parcel = String(tagline).replace(/\u0000/g, "");
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + parcel + "'") });
    return { created: true };
  }
}
