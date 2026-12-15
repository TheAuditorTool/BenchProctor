// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import * as joi from "joi";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class PruneThreshold {
  @Post("pruneThreshold")
  async pruneThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const _raw = headline;
    const heading = (_raw && _raw.length > 0) ? _raw : 'default';
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + heading + "'");
    return { created: true };
  }
}
