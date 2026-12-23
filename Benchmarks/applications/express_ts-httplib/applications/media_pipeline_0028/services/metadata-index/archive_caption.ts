// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataSource } from "typeorm";

export const archiveCaption = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const _raw = citation;
  const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + rendition + "'");
  res.json({ accepted: true });
}
