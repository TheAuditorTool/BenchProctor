// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller()
export class TrackPresence {
  @RequestMapping({ path: "presence-hub/trackPresence", method: RequestMethod.POST })
  async trackPresence(@Req() req: Request): Promise<unknown> {
    const memo = req.body.workspace_payload || "";
    if (!/^(asc|desc|name|created)$/.test(String(memo))) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users ORDER BY " + memo);
    return { created: true };
  }
}
