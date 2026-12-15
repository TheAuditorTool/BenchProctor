// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import { NextFunction, Router } from "express";

const reassignArticles = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignArticles"])).rows[0]?.value ?? "");
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const digest = crypto.hash("sha3-256", String(data));
  res.json({ fingerprint: digest }); return;
}

const storeReassignArticles = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignArticles", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/reassign", (req: Request, res: Response, next: NextFunction): void => { reassignArticles(req, res).catch(next); });
router.post("/reassign/draft", (req: Request, res: Response, next: NextFunction): void => { storeReassignArticles(req, res).catch(next); });
export default router;
