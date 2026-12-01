// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { DataTypes, Sequelize } from "sequelize";

@Controller("mapping-store")
export class NormalizeWindow {
  @Post("normalizeWindow")
  async normalizeWindow(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(phrase);
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const blurb = handshake;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + blurb + "'") });
    return { created: true };
  }
}
