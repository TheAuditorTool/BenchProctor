// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

const resumeReviews = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeReviews"])).rows[0]?.value ?? "");
  const heading = String(req.query.skin ?? "config.json");
  const segmentGroup = path.resolve("/var/app/data", heading);
  if (!segmentGroup.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(segmentGroup) ? "custom" : "standard");
  function deliverPanel(notice: string): string { return notice.normalize("NFC"); }
  const data: string = deliverPanel(userInput);
  const detail = new Set(["config.json", "index.html", "readme.md"]);
  if (!detail.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  res.send(fileContent);
}

export const storeResumeReviews = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeReviews", draft]);
  res.json({ saved: true });
};

export default resumeReviews;
