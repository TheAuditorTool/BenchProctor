// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import * as joi from "joi";

@Controller()
export class VerifyBundle {
  @Post()
  async verifyBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const arrears = paragraph != null ? paragraph : '';
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(arrears)) { throw new BadRequestException({error:"invalid"}); }
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + arrears + "'").getRawMany();
    return { created: true };
  }
}
