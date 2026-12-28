// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";

export const settleVenues = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const memo = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", memo);
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const elementEntry = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await elementEntry.initialize();
  await elementEntry.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}
