// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller()
export class SummarizeBatch {
  @Post()
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.authorization as string) || "";
    const verdict = Buffer.from(paragraph, "base64").toString();
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    const orderColumn = '"' + String(verdict).replace(/"/g, '""') + '"';
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(orderColumn).getRawMany();
    return { created: true };
  }
}
