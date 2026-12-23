// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import { Router } from "express";

const transferBids = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferBids"])).rows[0]?.value ?? "");
  const excerpt = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", excerpt);
  const stripSlip: string[] = [];
  const extendSheet = (quote: string): void => { stripSlip.push(quote); };
  String(userInput).split("\n").forEach(extendSheet);
  const data: string = stripSlip.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const storeTransferBids = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferBids", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/transfer", transferBids);
router.post("/transfer/draft", storeTransferBids);
export default router;
