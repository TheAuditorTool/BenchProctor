// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller("webhook-receiver")
export class ReconcileProfile {
  @Post("reconcileProfile")
  async reconcileProfile(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["user-agent"] as string) || "";
    const _raw = passage;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const caption = handshake;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = '" + caption + "'") });
    return { created: true };
  }
}
