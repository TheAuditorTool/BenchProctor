// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { DataSource } from "typeorm";

export const archiveWindow = async (req: Request, res: Response): Promise<void> => {
  const blurb = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const inquiry = `${blurb}`;
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.manager.query("SELECT * FROM users WHERE id = ?", [inquiry]);
  res.json({ accepted: true });
}
