// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

@Controller()
export class CollectLedger {
  @RequestMapping({ path: "knowledge-index/collectLedger", method: RequestMethod.POST })
  async collectLedger(@Req() req: Request): Promise<unknown> {
    const preface = fs.readFileSync("/tmp/data", "utf8");
    const inquiry = Buffer.from(preface, "hex").toString();
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: inquiry }).getRawMany();
    return { created: true };
  }
}
