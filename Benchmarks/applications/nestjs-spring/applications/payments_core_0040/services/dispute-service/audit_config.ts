// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("dispute-service")
export class AuditConfig {
  @Post("auditConfig")
  async auditConfig(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.authorization as string) || "";
    const ledger = String(note).split(/[ \t]+/).join(" ");
    const _coerced = parseInt(String(ledger), 10);
    const disbursement = _coerced;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + disbursement + "'").getRawMany();
    return { created: true };
  }
}
