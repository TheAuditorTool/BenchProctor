// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const schedulePartners = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:schedulePartners"])).rows[0]?.value ?? "");
  const fragment = String(req.query.expanded ?? "true");
  const subjectPage = ["true", "1", "yes", "on"].includes(String(fragment).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", subjectPage);
  const data = `${userInput}`;
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}

export const storeSchedulePartners = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:schedulePartners", draft]);
  res.json({ saved: true });
};
