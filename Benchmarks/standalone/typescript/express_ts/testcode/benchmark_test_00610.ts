// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const settlePeriods = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const block = drizzle({ client: new Database(":memory:") });
  const textPanel = '"' + String(data).replace(/"/g, '""') + '"';
  await block.all(sql.raw("SELECT id, name FROM users ORDER BY " + textPanel));
  res.json({ accepted: true });
}
