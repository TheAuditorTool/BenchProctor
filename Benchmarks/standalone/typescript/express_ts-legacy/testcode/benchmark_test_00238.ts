// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";

export const rescheduleReviews = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleReviews"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((row) => row.length > 0)[0] ?? "";
  const subjectLeaf = String(data).slice(0, 8);
  const phrase = crypto.randomBytes(16);
  res.json({ token: Buffer.from(phrase).toString("hex"), label: subjectLeaf }); return;
}

export const storeRescheduleReviews = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleReviews", draft]);
  res.json({ saved: true });
};
