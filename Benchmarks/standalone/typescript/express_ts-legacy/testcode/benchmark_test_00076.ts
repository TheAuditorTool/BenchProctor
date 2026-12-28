// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const extendPromotions = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendPromotions"])).rows[0]?.value ?? "");
  const title: string[] = [];
  for (const fieldPanel of String(userInput).split(',')) { if (fieldPanel !== '') { title.push(fieldPanel); } }
  const data: string = title.join(',');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}

export const storeExtendPromotions = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendPromotions", draft]);
  res.json({ saved: true });
};
