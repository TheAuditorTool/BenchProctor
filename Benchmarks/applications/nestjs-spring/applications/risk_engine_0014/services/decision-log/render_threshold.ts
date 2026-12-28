// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller()
export class RenderThreshold {
  @Post()
  async renderThreshold(@Req() req: Request): Promise<unknown> {
    const summary = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const [grievance] = String(summary).split(',');
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + grievance + "'").getRawMany();
    return { created: true };
  }
}
