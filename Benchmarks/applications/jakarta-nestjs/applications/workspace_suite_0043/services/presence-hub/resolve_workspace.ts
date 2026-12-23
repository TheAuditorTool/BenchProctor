// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

@Controller()
export class ResolveWorkspace {
  @RequestMapping({ path: "presence-hub/resolveWorkspace", method: RequestMethod.POST })
  async resolveWorkspace(@Req() req: Request): Promise<unknown> {
    const note = fs.readFileSync("/tmp/data", "utf8");
    const footnote = Buffer.from(note, "hex").toString();
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.manager.query("SELECT * FROM users WHERE id = ?", [footnote]);
    return { created: true };
  }
}
