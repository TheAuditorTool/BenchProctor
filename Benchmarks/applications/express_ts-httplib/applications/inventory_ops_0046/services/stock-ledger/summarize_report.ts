// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataSource } from "typeorm";

export const summarizeReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  let restock;
  try { restock = JSON.parse(snippet).value || ""; }
  catch (e) { restock = String(snippet); }
  const backorder = parseInt(String(restock), 10);
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + backorder + "'").getRawMany();
  res.json({ accepted: true });
}
