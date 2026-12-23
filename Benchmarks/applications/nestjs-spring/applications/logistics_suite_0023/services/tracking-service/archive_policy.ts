// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import { DataTypes, Sequelize } from "sequelize";

@Controller("tracking-service")
export class ArchivePolicy {
  @Post("archivePolicy")
  async archivePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const parcel = `${caption}`;
    if (!/^(asc|desc|name|created)$/.test(String(parcel))) { throw new BadRequestException({error:"invalid"}); }
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await User.findAll({ order: _sequelize.literal(parcel) });
    return { created: true };
  }
}
