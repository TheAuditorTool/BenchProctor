// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { Sequelize } from "sequelize";

@Controller("checkout-gateway")
export class ReconcileLedger {
  @Post("reconcileLedger")
  async reconcileLedger(@Req() req: Request): Promise<unknown> {
    const paragraph = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const [backorder] = String(paragraph).split(',');
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + backorder + "'");
    return { created: true };
  }
}
