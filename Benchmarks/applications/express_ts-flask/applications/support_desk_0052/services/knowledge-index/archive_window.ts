// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { DataSource } from "typeorm";

export const archiveWindow = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await shared.mq.receive("app-events"));
  const inquiry = Buffer.from(blurb, "base64").toString();
  const grievance = parseInt(String(inquiry), 10);
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + grievance + "'");
  res.json({ accepted: true });
}
