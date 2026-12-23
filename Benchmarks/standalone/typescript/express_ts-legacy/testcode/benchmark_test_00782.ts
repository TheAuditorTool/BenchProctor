// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

export const reserveSurveys = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reserveSurveys"])).rows[0]?.value ?? "");
  const panel = String(req.query.archived ?? "false");
  const listingBatch = ["true", "1", "yes", "on"].includes(String(panel).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", listingBatch);
  const data = nodeUtil.format("%s", userInput);
  const content = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(content) + "\n");
  res.json({ accepted: true });
}

export const storeReserveSurveys = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reserveSurveys", draft]);
  res.json({ saved: true });
};
