// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import Ajv from "ajv";

@Controller()
export class FetchSummary {
  @RequestMapping({ path: "sla-monitor/fetchSummary", method: RequestMethod.POST })
  async fetchSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
    const inquiry: string = parts.join(',');
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users ORDER BY " + _dataSource.driver.escape(String(inquiry)));
    return { created: true };
  }
}
