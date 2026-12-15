// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class EnrichMacro {
  @RequestMapping({ path: "escalation-service/enrichMacro", method: RequestMethod.POST })
  async enrichMacro(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.authorization as string) || "";
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(passage);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + grievance + "'") });
    return { created: true };
  }
}
