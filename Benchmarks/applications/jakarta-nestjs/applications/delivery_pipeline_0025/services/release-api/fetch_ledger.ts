// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("release-api")
export class FetchLedger {
  @Post("fetchLedger")
  async fetchLedger(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.referer as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(note);
    const footnote: string = readInput();
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    const orderColumn = '"' + String(footnote).replace(/"/g, '""') + '"';
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(orderColumn).getRawMany();
    return { created: true };
  }
}
