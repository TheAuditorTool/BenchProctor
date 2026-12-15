// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

export const approvePayments = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approvePayments"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

export const storeApprovePayments = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approvePayments", draft]);
  res.json({ saved: true });
};
