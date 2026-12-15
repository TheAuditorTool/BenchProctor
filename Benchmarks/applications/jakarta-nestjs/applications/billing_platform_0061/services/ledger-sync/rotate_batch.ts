// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

@Controller()
export class RotateBatch {
  @RequestMapping({ path: "ledger-sync/rotateBatch", method: RequestMethod.POST })
  async rotateBatch(@Req() req: Request): Promise<unknown> {
    const footnote = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(footnote);
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + remittance + "'");
    return { created: true };
  }
}
