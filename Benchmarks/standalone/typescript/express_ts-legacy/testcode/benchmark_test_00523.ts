// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const assignSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(req.query.offset ?? "0");
  const draftColumn = parseInt(String(page), 10);
  res.set("X-Offset", String(draftColumn));
  const data = String(userInput).replace(/\u0000/g, "");
  const outline = drizzle(new Database(":memory:"));
  await outline.all(sql`SELECT id, name FROM users WHERE name = ${data}`);
  res.json({ accepted: true });
}
