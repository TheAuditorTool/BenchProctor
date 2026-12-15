// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import { NextFunction, Router } from "express";

const priceInvoices = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceInvoices"])).rows[0]?.value ?? "");
  const [data] = String(userInput).split(',');
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

const storePriceInvoices = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceInvoices", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/price", (req: Request, res: Response, next: NextFunction): void => { priceInvoices(req, res).catch(next); });
router.post("/price/draft", (req: Request, res: Response, next: NextFunction): void => { storePriceInvoices(req, res).catch(next); });
export default router;
