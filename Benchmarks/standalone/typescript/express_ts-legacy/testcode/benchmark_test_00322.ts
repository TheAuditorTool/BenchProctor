// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const showCategories = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showCategories"])).rows[0]?.value ?? "");
  const notice = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = notice.value;
  const cellLeaf = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: clause } = cellLeaf.get(String(data))!;
  res.json({ quota: clause }); return;
}

export const storeShowCategories = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showCategories", draft]);
  res.json({ saved: true });
};
