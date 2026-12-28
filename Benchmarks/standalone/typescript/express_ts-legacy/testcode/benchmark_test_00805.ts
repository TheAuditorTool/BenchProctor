// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import knex from "knex";

export const reopenPartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const remarkEntry = String(req.query.city ?? "none");
  const summaryGroup = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const stripTile = await summaryGroup.raw("SELECT * FROM users WHERE id = ?", [remarkEntry]);
  res.set("X-City", Object.keys(stripTile ?? {}).length > 0 ? "listed" : "new");
  await summaryGroup.raw("SELECT * FROM users ORDER BY " + sortColumn);
  res.json({ accepted: true });
}
