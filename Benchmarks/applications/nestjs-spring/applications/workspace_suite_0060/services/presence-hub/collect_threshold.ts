// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import { DataSource } from "typeorm";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class CollectThreshold {
  @Post("collectThreshold")
  async collectThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const headline = String(remark).split(/[ \t]+/).join(" ");
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users WHERE id = '" + headline + "'");
    return { created: true };
  }
}
