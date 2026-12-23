// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataSource } from "typeorm";
import { escapeIdentifier } from "pg";

export const lockListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const [data] = String(userInput).split(',');
  const excerptLeaf = String(req.query.team ?? "none");
  const passage = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await passage.initialize();
  const slot = await passage.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(excerptLeaf)));
  res.set("X-Team", Object.keys(slot ?? {}).length > 0 ? "listed" : "new");
  await passage.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(data)));
  res.json({ accepted: true });
}
