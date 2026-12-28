// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import knex from "knex";

export const restorePartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const part = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const portionSheet = (await part.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
  if (!portionSheet) { res.status(404).json({ error: "account not found" }); return; }
  const row = portionSheet.name;
  res.json({ name: row }); return;
}
