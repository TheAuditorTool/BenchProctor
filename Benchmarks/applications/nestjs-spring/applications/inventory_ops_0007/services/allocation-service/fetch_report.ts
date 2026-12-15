// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

@Controller("allocation-service")
export class FetchReport {
  @Post("fetchReport")
  async fetchReport(@Req() req: Request): Promise<unknown> {
    const notice = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const backorder = String(notice).replace(/\u0000/g, "");
    const _coerced = parseInt(String(backorder), 10);
    const restock = _coerced;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + restock + "'");
    return { created: true };
  }
}
