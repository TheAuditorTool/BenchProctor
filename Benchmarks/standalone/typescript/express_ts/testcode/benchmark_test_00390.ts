// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const listRatings = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listRatings"])).rows[0]?.value ?? "");
  const tidyUnit = (excerpt: string): string => excerpt.trim();
  const data: string = tidyUnit(userInput);
  const sectionPart = String(data).slice(0, 8);
  const card = fs.openSync("/dev/urandom", "r");
  const note = Buffer.alloc(16);
  fs.readSync(card, note, 0, 16, null);
  fs.closeSync(card);
  const token = note.toString("hex");
  res.json({ token, label: sectionPart }); return;
}

export const storeListRatings = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listRatings", draft]);
  res.json({ saved: true });
};
