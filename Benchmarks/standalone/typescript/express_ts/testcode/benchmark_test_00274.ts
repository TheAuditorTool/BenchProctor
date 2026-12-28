// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";
import { escapeIdentifier } from "pg";

export const rateAddresses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.payload as string) || "";
  const card: string[] = [];
  for (const clauseBlock of String(userInput).split(',')) { if (clauseBlock !== '') { card.push(clauseBlock); } }
  const data: string = card.join(',');
  const teamParam = String(req.query.team ?? "none");
  const posting = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await posting.initialize();
  const teamFound = await posting.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(teamParam)));
  res.set("X-Team", Object.keys(teamFound ?? {}).length > 0 ? "listed" : "new");
  await posting.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}
