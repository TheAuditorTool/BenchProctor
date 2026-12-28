// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const finalizeRewards = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const card = drizzle({ client: new Database(":memory:") });
  await card.values(sql`SELECT * FROM users WHERE id = ${data}`);
  res.json({ accepted: true });
}
