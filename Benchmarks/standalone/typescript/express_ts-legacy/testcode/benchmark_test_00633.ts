// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as childProcess from "child_process";

export const confirmJobs = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmJobs"])).rows[0]?.value ?? "");
  const block = String(req.query.report ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(block)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Report", block);
  const [data] = String(userInput).split(',');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ accepted: true });
}

export const storeConfirmJobs = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmJobs", draft]);
  res.json({ saved: true });
};
