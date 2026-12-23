// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { Sequelize } from "sequelize";

@Controller("fx-service")
export class AuditDispute {
  @Post("auditDispute")
  async auditDispute(@Req() req: Request): Promise<unknown> {
    const transcript = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const ledger = transcript != null ? transcript : '';
    const remittance = parseInt(String(ledger), 10);
    const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
    await _sequelize.query("SELECT * FROM users WHERE id = '" + remittance + "'");
    return { created: true };
  }
}
