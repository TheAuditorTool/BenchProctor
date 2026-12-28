// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller()
export class AnnotateManifest {
  @Post()
  async annotateManifest(@Req() req: Request): Promise<unknown> {
    const preface = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _raw = preface;
    const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(addendum))) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users ORDER BY " + addendum);
    return { created: true };
  }
}
