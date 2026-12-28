// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import Ajv from "ajv";

@Controller("dispute-service")
export class EnrichWallet {
  @RequestMapping({ path: "enrichWallet", method: RequestMethod.POST })
  async enrichWallet(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const wording = _requestDoc.value;
    const ledger = String(wording).replace(/\u0000/g, "");
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query(..._dataSource.driver.escapeQueryWithParameters("SELECT * FROM users WHERE id = :id", { id: ledger }, {}));
    return { created: true };
  }
}
