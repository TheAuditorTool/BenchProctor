// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import { NextFunction, Router } from "express";

const activateBranches = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:activateBranches"])).rows[0]?.value ?? "");
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const processed = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(processed) + "\n");
  res.json({ accepted: true });
}

const storeActivateBranches = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:activateBranches", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/activate", (req: Request, res: Response, next: NextFunction): void => { activateBranches(req, res).catch(next); });
router.post("/activate/draft", (req: Request, res: Response, next: NextFunction): void => { storeActivateBranches(req, res).catch(next); });
export default router;
