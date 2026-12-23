// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const activateBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function settleUnit(outline: string): string { return outline.normalize("NFC"); }
  const data: string = settleUnit(userInput);
  const fieldPanel = drizzle(new Database(":memory:"));
  await fieldPanel.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ accepted: true });
}
