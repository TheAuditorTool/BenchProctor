// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller({ path: "directory-sync", scope: Scope.DEFAULT })
export class FormatCheckpoint {
  @Post("formatCheckpoint")
  async formatCheckpoint(@Req() req: Request): Promise<unknown> {
    const passage = (req.body?.payload as string) || "";
    const persona = `${passage}`;
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: persona } });
    return { created: true };
  }
}
