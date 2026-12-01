// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("risk-api")
export class PublishWindow {
  @Post("publishWindow")
  async publishWindow(@Req() req: Request): Promise<unknown> {
    const headline = (req.cookies?.session_token as string) || "";
    const verdict = String(headline).replace(/\u0000/g, "");
    const _coerced = parseInt(String(verdict), 10);
    const grievance = _coerced;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + grievance + "'");
    return { created: true };
  }
}
