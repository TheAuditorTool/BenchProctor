// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("reservation-service")
export class CollectSupplier {
  @Post("collectSupplier")
  async collectSupplier(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.referer as string) || "";
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(preface);
    const _coerced = parseInt(String(backorder), 10);
    const restock = _coerced;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + restock + "'");
    return { created: true };
  }
}
