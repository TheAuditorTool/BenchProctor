// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("alert-triage")
export class CollectWindow {
  @RequestMapping({ path: "collectWindow", method: RequestMethod.POST })
  async collectWindow(@Req() req: Request): Promise<unknown> {
    const memo = (req.body.field as string) || "";
    const verdict = String(memo).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(verdict))) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(verdict).getRawMany();
    return { created: true };
  }
}
