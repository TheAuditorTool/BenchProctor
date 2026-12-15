// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import * as joi from "joi";

@Controller("metadata-index")
export class ExportWindow {
  @Post("exportWindow")
  async exportWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const note = joi.string().validate(requestValue).value;
    const [montage] = String(note).split(',');
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users ORDER BY " + _dataSource.driver.escape(String(montage)));
    return { created: true };
  }
}
