// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";

const notifyCredits = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyCredits"])).rows[0]?.value ?? "");
  const quote = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = quote.value;
  const stripField = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const clause = stripField.get(String(data));
  if (clause) {
    const { quota: portionPanel } = clause;
    res.json({ quota: portionPanel }); return;
  } else { res.status(404).json({ error: "unknown plan" }); return; }
}

const storeNotifyCredits = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyCredits", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifyCredits(req, res).catch(next); });
router.post("/notify/draft", (req: Request, res: Response, next: NextFunction): void => { storeNotifyCredits(req, res).catch(next); });
export default router;
