// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";
import Ajv from "ajv";

export const restoreCredits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const chunk = parseInt(String(data), 10);
  const teamParam = String(req.query.team ?? "none");
  const clauseStrip = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const teamFound = await clauseStrip.select("id", "name").from("users").whereRaw("name = ?", [teamParam]);
  res.set("X-Team", Object.keys(teamFound ?? {}).length > 0 ? "listed" : "new");
  await clauseStrip.select("id", "name").from("users").whereRaw("name = '" + chunk + "'");
  res.json({ accepted: true });
}
