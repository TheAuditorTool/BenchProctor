// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const resumeTerms = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeTerms"])).rows[0]?.value ?? "");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const heading = parseInt(data, 10);
  const outlineTile = (heading + 1) | 0;
  const note = Buffer.alloc(outlineTile);
  res.json({ allocated: note.length }); return;
}

export const storeResumeTerms = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeTerms", draft]);
  res.json({ saved: true });
};
