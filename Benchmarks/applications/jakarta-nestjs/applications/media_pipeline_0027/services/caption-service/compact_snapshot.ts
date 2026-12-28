// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import * as joi from "joi";

@Controller()
export class CompactSnapshot {
  @Post()
  async compactSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const montage = subject != null ? subject : '';
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.manager.query("SELECT * FROM users WHERE id = ?", [montage]);
    return { created: true };
  }
}
