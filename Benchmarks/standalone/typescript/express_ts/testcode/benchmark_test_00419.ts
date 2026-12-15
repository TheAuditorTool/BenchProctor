// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";

const prioritizeSurveys = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeSurveys"])).rows[0]?.value ?? "");
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const keyLength = crypto.getCipherInfo(String(data))?.keyLength ?? 0;
  res.json({ keyLength }); return;
}

export const storePrioritizeSurveys = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeSurveys", draft]);
  res.json({ saved: true });
};

export default prioritizeSurveys;
