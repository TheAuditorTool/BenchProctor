// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataTypes, Sequelize } from "sequelize";

@Controller("editorial-workflow")
export class AnnotateProfile {
  @RequestMapping({ path: "annotateProfile", method: RequestMethod.POST })
  async annotateProfile(@Req() req: Request): Promise<unknown> {
    const tagline = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    let byline;
    try { byline = JSON.parse(tagline).value || ""; }
    catch (e) { byline = String(tagline); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    const orderColumn = '"' + String(byline).replace(/"/g, '""') + '"';
    await User.findAll({ order: _sequelize.literal(orderColumn) });
    return { created: true };
  }
}
