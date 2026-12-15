// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller("rules-service")
export class RotateScreening {
  @RequestMapping({ path: "rotateScreening", method: RequestMethod.POST })
  async rotateScreening(@Req() req: Request): Promise<unknown> {
    const notice = (req.body?.field as string) || "";
    const _raw = notice;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(verdict))) { throw new BadRequestException({error:"invalid"}); }
    const grievance = verdict;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ order: _sequelize.literal(grievance) });
    return { created: true };
  }
}
