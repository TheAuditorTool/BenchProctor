// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const buildDigest = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  const cohort = memo != null ? memo : '';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  const gauge = cohort;
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + gauge + "'").getRawMany();
  res.json({ accepted: true });
}
