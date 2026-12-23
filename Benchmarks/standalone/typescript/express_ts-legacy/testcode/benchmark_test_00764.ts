// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const submitReservations = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitReservations"])).rows[0]?.value ?? "");
  const extent = String(req.query.skin ?? "config.json");
  const recordStrip = new Set(["config.json", "index.html", "readme.md"]);
  if (!recordStrip.has(extent)) { res.status(403).json({error:"forbidden"}); return; }
  const portion = "/var/app/data/" + extent;
  res.set("X-Skin", fs.existsSync(portion) ? "custom" : "standard");
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const piece = path.resolve("/var/app/data", data);
  if (!piece.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(piece);
  res.json({ accepted: true });
}

export const storeSubmitReservations = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitReservations", draft]);
  res.json({ saved: true });
};
