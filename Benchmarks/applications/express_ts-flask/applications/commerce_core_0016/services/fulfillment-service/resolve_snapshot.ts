// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.referer as string) || "";
  const voucher = String(heading).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(voucher)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + backorder + "'");
  res.json({ accepted: true });
}
