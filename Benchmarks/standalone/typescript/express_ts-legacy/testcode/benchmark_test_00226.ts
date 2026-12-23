// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataSource } from "typeorm";

export const showLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const quote = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await quote.initialize();
  await quote.query("SELECT * FROM users ORDER BY " + data);
  res.json({ accepted: true });
}
