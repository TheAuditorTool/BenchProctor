// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataSource } from "typeorm";

export const resolveMessage = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const bulletin = `${headline}`;
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users WHERE id = '" + bulletin + "'");
  res.json({ accepted: true });
}
