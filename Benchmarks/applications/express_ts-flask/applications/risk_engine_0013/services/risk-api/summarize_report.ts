// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const summarizeReport = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.cookies?.session_token as string) || "";
  const verdict = headline != null ? headline : '';
  const _coerced = parseInt(String(verdict), 10);
  const grievance = _coerced;
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + grievance + "'").getRawMany();
  res.json({ accepted: true });
}
