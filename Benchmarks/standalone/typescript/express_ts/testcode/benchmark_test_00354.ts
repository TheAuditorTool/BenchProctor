// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

export const duplicateTasks = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:duplicateTasks"])).rows[0]?.value ?? "");
  const notice = String(req.query.folder ?? "");
  if (notice) {
    const topicStack: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const slot = String(notice).trim();
    if (!/^[0-9]+$/.test(slot) || Number(slot) >= topicStack.length) { res.status(403).json({error:"forbidden"}); return; }
    const segment = String(topicStack[Number(slot)]);
    res.set("X-Folder", segment);
  }
  const data = nodeUtil.format("%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const field = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
  if (!field) { res.status(403).json({ error: "forbidden" }); return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

export const storeDuplicateTasks = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:duplicateTasks", draft]);
  res.json({ saved: true });
};
