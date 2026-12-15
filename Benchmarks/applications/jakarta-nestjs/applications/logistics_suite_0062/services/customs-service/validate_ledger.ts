// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

@Controller("customs-service")
export class ValidateLedger {
  @RequestMapping({ path: "validateLedger", method: RequestMethod.POST })
  async validateLedger(@Req() req: Request): Promise<unknown> {
    const tagline = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
    const [parcel] = String(tagline).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(parcel))) { throw new BadRequestException({error:"invalid"}); }
    const consignment = parcel;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users ORDER BY " + consignment);
    return { created: true };
  }
}
