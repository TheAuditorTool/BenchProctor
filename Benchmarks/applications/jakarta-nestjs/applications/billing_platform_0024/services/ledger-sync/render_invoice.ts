// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import { DataSource } from "typeorm";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class RenderInvoice {
  @Post("renderInvoice")
  async renderInvoice(@Req() req: Request): Promise<unknown> {
    const quotation = (await shared.mq.receive("app-events"));
    const parts: string[] = [];
    for (const token of String(quotation).split(',')) { if (token !== '') { parts.push(token); } }
    const remittance: string = parts.join(',');
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    const orderColumn = '"' + String(remittance).replace(/"/g, '""') + '"';
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(orderColumn).getRawMany();
    return { created: true };
  }
}
