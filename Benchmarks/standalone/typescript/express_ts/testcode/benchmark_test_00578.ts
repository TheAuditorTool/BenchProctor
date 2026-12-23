// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const lockReceipts = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockReceipts"])).rows[0]?.value ?? "");
  const remark = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(remark))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", remark);
  const sheetPart: string[] = [];
  const unfoldLine = (excerpt: string): void => { sheetPart.push(excerpt); };
  String(userInput).split("\n").forEach(unfoldLine);
  const data: string = sheetPart.join("\n");
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

export const storeLockReceipts = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockReceipts", draft]);
  res.json({ saved: true });
};
