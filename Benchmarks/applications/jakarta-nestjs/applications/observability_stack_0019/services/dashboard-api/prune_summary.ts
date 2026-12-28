// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import { createClient } from "redis";

@Controller("dashboard-api")
export class PruneSummary {
  @Post("pruneSummary")
  async pruneSummary(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const heading = (await _cache.get("user_data")) || "";
    const cohort = new TextDecoder("utf-8").decode(Buffer.from(heading, "utf-8"));
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(cohort)) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + cohort + "'");
    return { created: true };
  }
}
