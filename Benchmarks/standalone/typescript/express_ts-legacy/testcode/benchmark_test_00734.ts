// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const planInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const outline = drizzle(new Database(":memory:"));
  const draftStack = (await outline.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(userInput), 10)} LIMIT 1`) as Array<{ name: string }>)[0];
  if (draftStack) {
    const strip = draftStack.name;
    res.json({ name: strip }); return;
  } else { res.status(404).json({ error: "account not found" }); return; }
  res.json({ accepted: true });
}
