// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import { DataSource } from "typeorm";

export const fetchSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const note = joi.string().validate(requestValue).value;
  const footnote = nodeUtil.format("%s", note);
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + footnote + "'");
  res.json({ accepted: true });
}
