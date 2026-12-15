// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { DataSource } from "typeorm";

@Controller("reconcile-service")
export class AuditDigest {
  @Post("auditDigest")
  async auditDigest(@Req() req: Request): Promise<unknown> {
    const heading = (await shared.mq.receive("app-events"));
    const [ledger] = String(heading).split(',');
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + ledger + "'").getRawMany();
    return { created: true };
  }
}
