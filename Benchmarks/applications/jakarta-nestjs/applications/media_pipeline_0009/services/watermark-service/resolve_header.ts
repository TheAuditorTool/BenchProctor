// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataTypes, Sequelize } from "sequelize";

@Controller()
export class ResolveHeader {
  @RequestMapping({ path: "watermark-service/resolveHeader", method: RequestMethod.POST })
  async resolveHeader(@Req() req: Request): Promise<unknown> {
    const tagline = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const rendition = tagline != null ? tagline : '';
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(rendition)) { throw new BadRequestException({error:"invalid"}); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + rendition + "'") });
    return { created: true };
  }
}
