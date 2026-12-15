// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { DataSource } from "typeorm";

export const publishSchedule = async (req: Request, res: Response): Promise<void> => {
  const remark = (await shared.mq.receive("app-events"));
  const headline = Buffer.from(remark, "base64").toString();
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(headline)) { res.status(400).json({error:"invalid"}); return; }
  const caption = headline;
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + caption + "'");
  res.json({ accepted: true });
}
