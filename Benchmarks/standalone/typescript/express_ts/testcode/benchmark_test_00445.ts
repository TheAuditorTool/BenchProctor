// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const listProposals = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listProposals"])).rows[0]?.value ?? "");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const item = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const snapshotSheet = item;
  if (!Number.isFinite(snapshotSheet) || snapshotSheet < 0 || snapshotSheet > 1048576) { res.status(400).json({ error: "out of range" }); return; }
  const passage = Buffer.alloc(snapshotSheet + 1);
  res.json({ allocated: passage.length }); return;
}

export const storeListProposals = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listProposals", draft]);
  res.json({ saved: true });
};
