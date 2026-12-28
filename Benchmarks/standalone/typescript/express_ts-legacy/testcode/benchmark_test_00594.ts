// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as childProcess from "child_process";
import * as zod from "zod";

export const reopenUnits = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenUnits"])).rows[0]?.value ?? "");
  const block = String(req.query.report ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(block)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Report", block);
  const [data] = String(userInput).split(',');
  const contentEntry = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!contentEntry.success) { res.status(400).json({error:"invalid"}); return; }
  const chunk = contentEntry.data;
  childProcess.spawnSync("sh", { input: "ls -l " + chunk, encoding: "utf8" });
  res.json({ accepted: true });
}

export const storeReopenUnits = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenUnits", draft]);
  res.json({ saved: true });
};
