// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class ValidateReport {
  @Post("validateReport")
  async validateReport(@Req() req: Request): Promise<unknown> {
    const wording = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(wording).split("\n").forEach(collect);
    const remittance: string = lines.join("\n");
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    const orderColumn = '"' + String(remittance).replace(/"/g, '""') + '"';
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(orderColumn).getRawMany();
    return { created: true };
  }
}
