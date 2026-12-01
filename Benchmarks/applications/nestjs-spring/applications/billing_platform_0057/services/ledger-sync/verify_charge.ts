// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { DataSource } from "typeorm";

@Controller("ledger-sync")
export class VerifyCharge {
  @Post("verifyCharge")
  async verifyCharge(@Req() req: Request): Promise<unknown> {
    const caption = (req.query.id as string) || "";
    const remittance = nodeUtil.format("%s", caption);
    const _coerced = parseInt(String(remittance), 10);
    const dunning = _coerced;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + dunning + "'").getRawMany();
    return { created: true };
  }
}
