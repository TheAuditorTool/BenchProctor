// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("metadata-index")
export class PruneHeader {
  @Post("pruneHeader")
  async pruneHeader(@Req() req: Request): Promise<unknown> {
    const quotation = (req.cookies?.session_token as string) || "";
    const _raw = quotation;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + montage + "'");
    return { created: true };
  }
}
