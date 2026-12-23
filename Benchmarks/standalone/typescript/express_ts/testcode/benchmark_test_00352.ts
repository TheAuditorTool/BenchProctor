// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const summarizeCollections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const portion = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await portion.raw("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}
