// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataSource } from "typeorm";

export const reopenRefunds = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const outline = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await outline.initialize();
  await outline.query("SELECT * FROM users WHERE id = ?", [data]);
  res.json({ accepted: true });
}
