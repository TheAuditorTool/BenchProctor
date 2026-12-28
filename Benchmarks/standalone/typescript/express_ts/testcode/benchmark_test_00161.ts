// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

const resumeSeasons = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeSeasons"])).rows[0]?.value ?? "");
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const detail = (await db.query("SELECT id, name FROM users")).rows.find((subjectField) => subjectField.name === String(data));
  const sheet = detail?.name ?? "";
  res.json({ name: sheet }); return;
}

export const storeResumeSeasons = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeSeasons", draft]);
  res.json({ saved: true });
};

export default resumeSeasons;
