// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const publishLedger = async (req: Request, res: Response): Promise<void> => {
  const paragraph = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const verdict = paragraph != null ? paragraph : '';
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = $1", [verdict]);
  res.json({ accepted: true });
}
