// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { DataSource } from "typeorm";

@Controller("bounce-handler")
export class CollectProfile {
  @Post("collectProfile")
  async collectProfile(@Req() req: Request): Promise<unknown> {
    const footnote = process.env.MESSAGING_INPUT_0001 || "";
    const bulletin = nodeUtil.format("%s", footnote);
    const _coerced = parseInt(String(bulletin), 10);
    const paragraph = _coerced;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + paragraph + "'");
    return { created: true };
  }
}
