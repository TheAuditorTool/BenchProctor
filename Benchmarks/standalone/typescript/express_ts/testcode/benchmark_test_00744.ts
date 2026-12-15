// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Router } from "express";

const rateBatches = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateBatches"])).rows[0]?.value ?? "");
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}

const storeRateBatches = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateBatches", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/rate", rateBatches);
router.post("/rate/draft", storeRateBatches);
export default router;
