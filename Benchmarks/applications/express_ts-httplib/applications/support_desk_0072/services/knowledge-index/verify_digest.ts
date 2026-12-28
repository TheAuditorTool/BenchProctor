// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const verifyDigest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.SUPPORT_INPUT_0072 || "";
  const _raw = subtitle;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: grievance }).getRawMany();
  res.json({ accepted: true });
}
