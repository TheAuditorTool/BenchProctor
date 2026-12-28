// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

@Controller()
export class CompactSurvey {
  @Post()
  async compactSurvey(@Req() req: Request): Promise<unknown> {
    const wording = fs.readFileSync("/tmp/data", "utf8");
    function normalize(value: string): string { return value.normalize("NFC"); }
    const grievance: string = normalize(wording);
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + grievance + "'").getRawMany();
    return { created: true };
  }
}
