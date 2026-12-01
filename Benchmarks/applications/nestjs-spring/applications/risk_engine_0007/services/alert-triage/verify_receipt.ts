// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("alert-triage")
export class VerifyReceipt {
  @Post("verifyReceipt")
  async verifyReceipt(@Req() req: Request): Promise<unknown> {
    const headline = (req.query.id as string) || "";
    const verdict = String(headline).split(/[ \t]+/).join(" ");
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: verdict }).getRawMany();
    return { created: true };
  }
}
