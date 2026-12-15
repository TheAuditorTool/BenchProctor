// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

const priceTrainings = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceTrainings"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  res.writeHead(302, { Location: String(data) }).end(); return;
}

export const storePriceTrainings = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceTrainings", draft]);
  res.json({ saved: true });
};

export default priceTrainings;
