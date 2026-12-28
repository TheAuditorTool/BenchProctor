// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { DataSource } from "typeorm";

@Controller()
export class NormalizeCheckpoint {
  @Post()
  async normalizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const montage = subject != null ? subject : '';
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + montage + "'");
    return { created: true };
  }
}
