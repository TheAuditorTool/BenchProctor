// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class ArchiveRoster {
  @Post("archiveRoster")
  async archiveRoster(@Req() req: Request): Promise<unknown> {
    const note = (req.body.field as string) || "";
    const [byline] = String(note).split(',');
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + byline + "'");
    return { created: true };
  }
}
