// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller()
export class PruneConfig {
  @Post()
  async pruneConfig(@Req() req: Request): Promise<unknown> {
    const phrase = process.env.MEDIA_INPUT_0010 || "";
    const rendition = phrase != null ? phrase : '';
    if (!/^(asc|desc|name|created)$/.test(String(rendition))) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(rendition).getRawMany();
    return { created: true };
  }
}
