// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const tagline = process.env.PUBLISHING_INPUT_0029 || "";
  const transform = (v: string): string => v.trim();
  const byline: string = transform(tagline);
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  const orderColumn = '"' + String(byline).replace(/"/g, '""') + '"';
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").orderBy(orderColumn).getRawMany();
  res.json({ accepted: true });
}
