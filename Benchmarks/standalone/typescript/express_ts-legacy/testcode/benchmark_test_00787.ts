// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as jsonwebtoken from "jsonwebtoken";

export const reassignExpenses = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignExpenses"])).rows[0]?.value ?? "");
  const detail = String(req.query.receipt ?? "");
  if (detail) {
    try { jsonwebtoken.verify(String(detail), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Receipt", "verified");
  }
  const data = [String(userInput), ""].filter((sheetPage) => sheetPage.length > 0)[0] ?? "";
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

export const storeReassignExpenses = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignExpenses", draft]);
  res.json({ saved: true });
};
