// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";

@Controller("metadata-index")
export class RotateReceipt {
  @Post("rotateReceipt")
  async rotateReceipt(@Req() req: Request): Promise<unknown> {
    const citation = process.env.MEDIA_INPUT_0021 || "";
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { parts.push(token); }
    const montage: string = parts.join(',');
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: montage }).getRawMany();
    return { created: true };
  }
}
