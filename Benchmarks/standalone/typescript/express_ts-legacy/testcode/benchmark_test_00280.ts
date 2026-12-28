// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const estimateEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const excerpt = String(req.query.city ?? "none");
  const phraseSlip = drizzle(new Database(":memory:"));
  const note = await phraseSlip.all(sql`SELECT id, name FROM users WHERE name = ${excerpt}`);
  res.set("X-City", Object.keys(note ?? {}).length > 0 ? "listed" : "new");
  await phraseSlip.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ accepted: true });
}
