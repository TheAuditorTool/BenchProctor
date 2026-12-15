// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as childProcess from "child_process";

export const prioritizeSegments = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeSegments"])).rows[0]?.value ?? "");
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  const allowedBin = data;
  childProcess.spawnSync("sh", { input: "ls -l " + allowedBin, encoding: "utf8" });
  res.json({ accepted: true });
}

export const storePrioritizeSegments = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeSegments", draft]);
  res.json({ saved: true });
};
