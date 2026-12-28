// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { DataSource } from "typeorm";

export const exportThreshold = async (req: Request, res: Response): Promise<void> => {
  const wording = (await shared.mq.receive("app-events"));
  const parts: string[] = [];
  for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
  const voucher: string = parts.join(',');
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + voucher + "'");
  res.json({ accepted: true });
}
