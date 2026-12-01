// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller("registry-service")
export class ArchiveFlag {
  @Post("archiveFlag")
  async archiveFlag(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.authorization as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(note);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    const orderColumn = '"' + String(handshake).replace(/"/g, '""') + '"';
    await User.findAll({ order: _sequelize.literal(orderColumn) });
    return { created: true };
  }
}
