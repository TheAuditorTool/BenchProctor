// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class ResolveCarrier {
  @RequestMapping({ path: "address-validator/resolveCarrier", method: RequestMethod.POST })
  async resolveCarrier(@Req() req: Request): Promise<unknown> {
    const tagline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    let parcel;
    try { parcel = JSON.parse(tagline).value || ""; }
    catch (e) { parcel = String(tagline); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: parcel } });
    return { created: true };
  }
}
