// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

export const cancelRegistrations = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelRegistrations"])).rows[0]?.value ?? "");
  const notice = String(req.query.folder ?? "");
  if (notice) {
    const textPage: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const paragraph = String(notice).trim();
    if (!/^[0-9]+$/.test(paragraph) || Number(paragraph) >= textPage.length) { res.status(403).json({error:"forbidden"}); return; }
    const segment = String(textPage[Number(paragraph)]);
    res.set("X-Folder", segment);
  }
  const data = nodeUtil.format("%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

export const storeCancelRegistrations = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelRegistrations", draft]);
  res.json({ saved: true });
};
