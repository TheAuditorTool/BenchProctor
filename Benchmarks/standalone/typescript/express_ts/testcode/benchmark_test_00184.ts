// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const pinPositions = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinPositions"])).rows[0]?.value ?? "");
  const tile = String(req.query.skin ?? "config.json");
  const summaryPanel = path.resolve("/var/app/data", tile);
  if (!summaryPanel.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(summaryPanel) ? "custom" : "standard");
  function extendColumn(detail: string): string { return detail.normalize("NFC"); }
  const data: string = extendColumn(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

export const storePinPositions = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinPositions", draft]);
  res.json({ saved: true });
};
