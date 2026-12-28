// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("preview-renderer")
export class AnnotateSummary {
  @Post("annotateSummary")
  async annotateSummary(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.authorization as string) || "";
    const [byline] = String(tagline).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(byline).getRawMany();
    return { created: true };
  }
}
