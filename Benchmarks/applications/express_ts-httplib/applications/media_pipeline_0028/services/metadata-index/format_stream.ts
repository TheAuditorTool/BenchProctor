// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const formatStream = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body?.field as string) || "";
  const _raw = citation;
  const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + rendition + "'").getRawMany();
  res.json({ accepted: true });
}
