// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { Sequelize } from "sequelize";

@Controller({ path: "feature-flags", scope: Scope.DEFAULT })
export class ValidateFlag {
  @Post("validateFlag")
  async validateFlag(@Req() req: Request): Promise<unknown> {
    const blurb = (await shared.mq.receive("app-events"));
    const _raw = blurb;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = $id", { bind: { id: handshake } });
    return { created: true };
  }
}
