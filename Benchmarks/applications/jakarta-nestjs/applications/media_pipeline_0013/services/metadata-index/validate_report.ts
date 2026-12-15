// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import Ajv from "ajv";

@Controller()
export class ValidateReport {
  @RequestMapping({ path: "metadata-index/validateReport", method: RequestMethod.POST })
  async validateReport(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const _raw = synopsis;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users ORDER BY " + _dataSource.driver.escape(String(montage)));
    return { created: true };
  }
}
