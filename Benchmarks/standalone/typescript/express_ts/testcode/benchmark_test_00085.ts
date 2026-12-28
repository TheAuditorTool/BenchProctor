// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const reviewProjects = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewProjects"])).rows[0]?.value ?? "");
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const column = (await db.query("SELECT id, name FROM users")).rows.find((portionStrip) => portionStrip.name === String(data));
  const item = (column as any).name;
  res.json({ name: item }); return;
}

export const storeReviewProjects = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewProjects", draft]);
  res.json({ saved: true });
};
