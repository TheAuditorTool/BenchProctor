// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";

const reassignQuotes = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignQuotes"])).rows[0]?.value ?? "");
  const [data] = String(userInput).split(',');
  const _coerced = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const boundedVal = _coerced;
  const requested = boundedVal;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { res.status(400).json({ error: "out of range" }); return; }
  const buf = Buffer.alloc(requested + 1);
  res.json({ allocated: buf.length }); return;
}

const storeReassignQuotes = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignQuotes", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/reassign", (req: Request, res: Response, next: NextFunction): void => { reassignQuotes(req, res).catch(next); });
router.post("/reassign/draft", (req: Request, res: Response, next: NextFunction): void => { storeReassignQuotes(req, res).catch(next); });
export default router;
