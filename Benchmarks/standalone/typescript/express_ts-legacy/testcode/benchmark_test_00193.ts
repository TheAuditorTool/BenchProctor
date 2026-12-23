// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import { NextFunction, Router } from "express";

const prioritizeTransfers = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeTransfers"])).rows[0]?.value ?? "");
  const topic = userInput;
  const data = (topic && topic.length > 0) ? topic : 'default';
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const storePrioritizeTransfers = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeTransfers", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/prioritize", (req: Request, res: Response, next: NextFunction): void => { prioritizeTransfers(req, res).catch(next); });
router.post("/prioritize/draft", (req: Request, res: Response, next: NextFunction): void => { storePrioritizeTransfers(req, res).catch(next); });
export default router;
