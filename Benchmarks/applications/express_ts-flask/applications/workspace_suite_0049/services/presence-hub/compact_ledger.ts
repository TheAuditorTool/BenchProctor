// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const compactLedger = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body as string) || "";
  const _raw = synopsis;
  const transcript = (_raw && _raw.length > 0) ? _raw : 'default';
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + transcript + "'");
  res.json({ accepted: true });
}
