// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

export const suspendCampaigns = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:suspendCampaigns"])).rows[0]?.value ?? "");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ accepted: true });
}

export const storeSuspendCampaigns = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:suspendCampaigns", draft]);
  res.json({ saved: true });
};
