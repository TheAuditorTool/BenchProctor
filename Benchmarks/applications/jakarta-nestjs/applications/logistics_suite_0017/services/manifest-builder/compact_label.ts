// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataTypes, Sequelize } from "sequelize";

@Controller("manifest-builder")
export class CompactLabel {
  @Post("compactLabel")
  async compactLabel(@Req() req: Request): Promise<unknown> {
    const heading = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const [parcel] = String(heading).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(parcel))) { throw new BadRequestException({error:"invalid"}); }
    const consignment = parcel;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ order: _sequelize.literal(consignment) });
    return { created: true };
  }
}
