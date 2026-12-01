// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("reservation-service")
export class CollectSupplier {
  @Post("collectSupplier")
  async collectSupplier(@Req() req: Request): Promise<unknown> {
    const transcript = (req.query.id as string) || "";
    const backorder = decodeURIComponent(transcript);
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: backorder }).getRawMany();
    return { created: true };
  }
}
