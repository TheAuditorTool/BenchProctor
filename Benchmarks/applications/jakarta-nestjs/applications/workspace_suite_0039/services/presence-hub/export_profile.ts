// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { DataSource } from "typeorm";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class ExportProfile {
  @Post("exportProfile")
  async exportProfile(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _raw = headline;
    const heading = (_raw && _raw.length > 0) ? _raw : 'default';
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = $1", [heading]);
    return { created: true };
  }
}
