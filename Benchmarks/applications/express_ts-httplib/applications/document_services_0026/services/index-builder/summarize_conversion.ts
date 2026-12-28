// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

export const summarizeConversion = async (req: Request, res: Response): Promise<void> => {
  const preface = fs.readFileSync("/tmp/data", "utf8");
  const addendum = `${preface}`;
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(addendum).getRawMany();
  res.json({ accepted: true });
}
