// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const loadCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const verdict: string = transform(headline);
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + verdict + "'").getRawMany();
  res.json({ accepted: true });
}
