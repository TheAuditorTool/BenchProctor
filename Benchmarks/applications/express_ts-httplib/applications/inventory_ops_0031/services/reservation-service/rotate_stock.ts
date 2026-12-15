// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const rotateStock = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const restock: string = normalize(summary);
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = $1", [restock]);
  res.json({ accepted: true });
}
