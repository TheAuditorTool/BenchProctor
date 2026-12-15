// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { DataSource } from "typeorm";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const montage = String(note).replace(/\u0000/g, "");
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.manager.query("SELECT * FROM users WHERE id = ?", [montage]);
  res.json({ accepted: true });
}
