// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const reconcileWarranties = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileWarranties"])).rows[0]?.value ?? "");
  const heading = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = heading.value;
  const checkedPath = path.normalize(data);
  fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

export const storeReconcileWarranties = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileWarranties", draft]);
  res.json({ saved: true });
};
