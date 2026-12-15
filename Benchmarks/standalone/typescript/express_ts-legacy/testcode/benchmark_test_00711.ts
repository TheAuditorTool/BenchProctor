// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";

const pinListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinListings"])).rows[0]?.value ?? "");
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

const storePinListings = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinListings", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/pin", (req: Request, res: Response, next: NextFunction): void => { pinListings(req, res).catch(next); });
router.post("/pin/draft", (req: Request, res: Response, next: NextFunction): void => { storePinListings(req, res).catch(next); });
export default router;
