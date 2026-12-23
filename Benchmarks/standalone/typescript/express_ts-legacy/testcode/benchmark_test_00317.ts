// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import { DataSource } from "typeorm";

const planDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const outline = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await outline.initialize();
  await outline.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}

const router = Router();
router.post("/plan", (req: Request, res: Response, next: NextFunction): void => { planDiscounts(req, res).catch(next); });
export default router;
