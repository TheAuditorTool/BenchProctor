// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const mergeContacts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const settlePiece = (page: string): string => page.trim();
  const data: string = settlePiece(userInput);
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const panelSlip = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await panelSlip.select("id", "name").from("users").orderByRaw(data);
  res.json({ accepted: true });
}
