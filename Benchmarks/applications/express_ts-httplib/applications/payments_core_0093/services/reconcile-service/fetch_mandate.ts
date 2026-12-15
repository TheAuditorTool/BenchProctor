// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const fetchMandate = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body.field as string) || "";
  const remittance = decodeURIComponent(paragraph);
  const _coerced = parseInt(String(remittance), 10);
  const ledger = _coerced;
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + ledger + "'");
  res.json({ accepted: true });
}
