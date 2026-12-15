// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { DataSource } from "typeorm";

@Controller()
export class BuildBatch {
  @RequestMapping({ path: "stock-ledger/buildBatch", method: RequestMethod.POST })
  async buildBatch(@Req() req: Request): Promise<unknown> {
    const notice = (await shared.mq.receive("app-events"));
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(notice).split("\n").forEach(collect);
    const restock: string = lines.join("\n");
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query(..._dataSource.driver.escapeQueryWithParameters("SELECT * FROM users WHERE id = :id", { id: restock }, {}));
    return { created: true };
  }
}
