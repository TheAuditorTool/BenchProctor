// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("caption-service")
export class AnnotateBatch {
  @Post("annotateBatch")
  async annotateBatch(@Req() req: Request): Promise<unknown> {
    const subject = (req.headers.referer as string) || "";
    const [rendition] = String(subject).split(',');
    const _coerced = parseInt(String(rendition), 10);
    const montage = _coerced;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + montage + "'").getRawMany();
    return { created: true };
  }
}
