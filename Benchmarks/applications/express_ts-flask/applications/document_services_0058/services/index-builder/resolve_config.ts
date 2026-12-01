// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const resolveConfig = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.params.id as string) || "";
  const addendum = String(heading).split(/[ \t]+/).join(" ");
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + addendum + "'");
  res.json({ accepted: true });
}
