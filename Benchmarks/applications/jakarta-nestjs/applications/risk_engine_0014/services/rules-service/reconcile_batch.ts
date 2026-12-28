// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { DataTypes, Sequelize } from "sequelize";

@Controller("rules-service")
export class ReconcileBatch {
  @RequestMapping({ path: "reconcileBatch", method: RequestMethod.POST })
  async reconcileBatch(@Req() req: Request): Promise<unknown> {
    const summary = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const _raw = summary;
    const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
    const verdict = parseInt(String(grievance), 10);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + verdict + "'") });
    return { created: true };
  }
}
