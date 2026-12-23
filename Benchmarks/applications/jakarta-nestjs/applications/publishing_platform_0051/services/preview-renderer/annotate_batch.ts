// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { DataSource } from "typeorm";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class AnnotateBatch {
  @Post("annotateBatch")
  async annotateBatch(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(note).split("\n").forEach(collect);
    const byline: string = lines.join("\n");
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(byline).getRawMany();
    return { created: true };
  }
}
