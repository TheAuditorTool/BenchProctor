// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";

export const duplicatePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:duplicatePrescriptions"])).rows[0]?.value ?? "");
  const slot: string[] = [];
  slot.push(String(userInput));
  const data = slot.join("");
  const contentRow = crypto.getCipherInfo(String(data));
  if (!contentRow) { res.status(404).json({ error: "unknown cipher" }); return; }
  const quote = contentRow.keyLength;
  res.json({ keyLength: quote }); return;
}

export const storeDuplicatePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:duplicatePrescriptions", draft]);
  res.json({ saved: true });
};
