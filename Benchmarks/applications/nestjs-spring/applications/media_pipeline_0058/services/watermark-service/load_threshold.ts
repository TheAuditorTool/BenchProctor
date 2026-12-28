// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class LoadThreshold {
  @RequestMapping({ path: "watermark-service/loadThreshold", method: RequestMethod.POST })
  async loadThreshold(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.payload as string) || "";
    const rendition = `${memo}`;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: rendition } });
    return { created: true };
  }
}
