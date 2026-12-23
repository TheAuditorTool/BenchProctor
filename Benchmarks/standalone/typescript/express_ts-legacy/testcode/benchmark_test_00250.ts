// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const submitVehicles = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitVehicles"])).rows[0]?.value ?? "");
  const piece = String(req.query.expanded ?? "true");
  const subjectBatch = ["true", "1", "yes", "on"].includes(String(piece).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", subjectBatch);
  const data = `${userInput}`;
  const entry = parseFloat(String(data));
  new Function("return (" + String(entry) + ");")();
  res.json({ accepted: true });
}

export const storeSubmitVehicles = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitVehicles", draft]);
  res.json({ saved: true });
};
