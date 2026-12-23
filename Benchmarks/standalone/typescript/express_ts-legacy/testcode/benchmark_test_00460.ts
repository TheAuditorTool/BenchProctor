// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const duplicateCarts = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:duplicateCarts"])).rows[0]?.value ?? "");
  const posting = String(req.query.skin ?? "config.json");
  const summaryLine = new Set(["config.json", "index.html", "readme.md"]);
  if (!summaryLine.has(posting)) { res.status(403).json({error:"forbidden"}); return; }
  const memo = "/var/app/data/" + posting;
  res.set("X-Skin", fs.existsSync(memo) ? "custom" : "standard");
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}

export const storeDuplicateCarts = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:duplicateCarts", draft]);
  res.json({ saved: true });
};
