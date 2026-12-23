// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { Sequelize } from "sequelize";

@Controller()
export class CompactConfig {
  @Post()
  async compactConfig(@Req() req: Request): Promise<unknown> {
    const summary = (req.body?.field as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(summary).split("\n").forEach(collect);
    const addendum: string = lines.join("\n");
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + addendum + "'");
    return { created: true };
  }
}
