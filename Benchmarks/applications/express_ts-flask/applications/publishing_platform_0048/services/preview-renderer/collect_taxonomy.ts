// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataSource } from "typeorm";

export const collectTaxonomy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const addendum = String(phrase).split(/[ \t]+/).join(" ");
  const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users ORDER BY " + _dataSource.driver.escape(String(addendum)));
  res.json({ accepted: true });
}
