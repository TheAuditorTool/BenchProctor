// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";

const splitListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitListings"])).rows[0]?.value ?? "");
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  res.send(String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}

const storeSplitListings = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitListings", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/split", (req: Request, res: Response, next: NextFunction): void => { splitListings(req, res).catch(next); });
router.post("/split/draft", (req: Request, res: Response, next: NextFunction): void => { storeSplitListings(req, res).catch(next); });
export default router;
