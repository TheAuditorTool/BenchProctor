// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { DataTypes, Sequelize } from "sequelize";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class EnrichCaption {
  @Post("enrichCaption")
  async enrichCaption(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.MEDIA_INPUT_0009 || "";
    const parts: string[] = [];
    for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
    const rendition: string = parts.join(',');
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: rendition } });
    return { created: true };
  }
}
