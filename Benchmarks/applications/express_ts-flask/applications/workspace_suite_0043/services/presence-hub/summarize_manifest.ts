// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { DataSource } from "typeorm";

export const summarizeManifest = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body.payload as string) || "";
  const footnote = nodeUtil.format("%s", note);
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: footnote }).getRawMany();
  res.json({ accepted: true });
}
