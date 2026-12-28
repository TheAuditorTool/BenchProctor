// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { Sequelize } from "sequelize";

@Controller("directory-sync")
export class BuildReport {
  @Post("buildReport")
  async buildReport(@Req() req: Request): Promise<unknown> {
    const paragraph = fs.readFileSync("/tmp/data", "utf8");
    const persona = Buffer.from(paragraph, "hex").toString();
    const blurb = parseInt(String(persona), 10);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + blurb + "'");
    return { created: true };
  }
}
