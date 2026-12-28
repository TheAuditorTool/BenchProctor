// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import { NextFunction, Router } from "express";

const lockLeads = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockLeads"])).rows[0]?.value ?? "");
  const title: string[] = [];
  for (const chunkField of String(userInput).split(',')) { if (chunkField !== '') { title.push(chunkField); } }
  const data: string = title.join(',');
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}

const storeLockLeads = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockLeads", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/lock", (req: Request, res: Response, next: NextFunction): void => { lockLeads(req, res).catch(next); });
router.post("/lock/draft", (req: Request, res: Response, next: NextFunction): void => { storeLockLeads(req, res).catch(next); });
export default router;
