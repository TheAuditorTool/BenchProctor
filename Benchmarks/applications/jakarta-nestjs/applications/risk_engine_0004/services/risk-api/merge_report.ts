// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller()
export class MergeReport {
  @RequestMapping({ path: "risk-api/mergeReport", method: RequestMethod.POST })
  async mergeReport(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.field as string) || "";
    const grievance = decodeURIComponent(subtitle);
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = $1", [grievance]);
    return { created: true };
  }
}
