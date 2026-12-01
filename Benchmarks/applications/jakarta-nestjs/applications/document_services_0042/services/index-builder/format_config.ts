// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { DataSource } from "typeorm";

@Controller("index-builder")
export class FormatConfig {
  @Post("formatConfig")
  async formatConfig(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _raw = subtitle;
    const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(addendum)) { throw new BadRequestException({error:"invalid"}); }
    const dossier = addendum;
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + dossier + "'").getRawMany();
    return { created: true };
  }
}
