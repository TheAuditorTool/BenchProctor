// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class PruneReceipt {
  @Post("pruneReceipt")
  async pruneReceipt(@Req() req: Request): Promise<unknown> {
    const subtitle = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const _raw = subtitle;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = :id", { replacements: { id: persona } });
    return { created: true };
  }
}
