// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";

const estimateBadges = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimateBadges"])).rows[0]?.value ?? "");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("__Host-sid", sidParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.cookie("token", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

const storeEstimateBadges = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimateBadges", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/estimate", (req: Request, res: Response, next: NextFunction): void => { estimateBadges(req, res).catch(next); });
router.post("/estimate/draft", (req: Request, res: Response, next: NextFunction): void => { storeEstimateBadges(req, res).catch(next); });
export default router;
