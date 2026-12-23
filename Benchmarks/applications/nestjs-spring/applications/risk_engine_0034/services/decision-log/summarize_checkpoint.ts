// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import * as joi from "joi";

@Controller("decision-log")
export class SummarizeCheckpoint {
  @RequestMapping({ path: "summarizeCheckpoint", method: RequestMethod.POST })
  async summarizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const _raw = paragraph;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = $1", [verdict]);
    return { created: true };
  }
}
