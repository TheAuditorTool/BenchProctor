// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("dispute-service")
export class RotateManifest {
  @RequestMapping({ path: "rotateManifest", method: RequestMethod.POST })
  async rotateManifest(@Req() req: Request): Promise<unknown> {
    const subject = (req.body.field as string) || "";
    const ledger = subject != null ? subject : '';
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: ledger }).getRawMany();
    return { created: true };
  }
}
