// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

@Controller()
export class ResolvePayout {
  @RequestMapping({ path: "reconcile-service/resolvePayout", method: RequestMethod.POST })
  async resolvePayout(@Req() req: Request): Promise<unknown> {
    const headline = fs.readFileSync("/tmp/data", "utf8");
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(headline).split("\n").forEach(collect);
    const ledger: string = lines.join("\n");
    const _coerced = parseInt(String(ledger), 10);
    const remittance = _coerced;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + remittance + "'").getRawMany();
    return { created: true };
  }
}
