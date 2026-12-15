// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class MergeDigest {
  @RequestMapping({ path: "session-store/mergeDigest", method: RequestMethod.POST })
  async mergeDigest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.field as string) || "";
    const _raw = subtitle;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const _coerced = parseInt(String(persona), 10);
    const excerpt = _coerced;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + excerpt + "'") });
    return { created: true };
  }
}
