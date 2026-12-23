// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as https from "https";

export const trackInvoices = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackInvoices"])).rows[0]?.value ?? "");
  const detail: string[] = [];
  for (const columnRecord of String(userInput).split(',')) { if (columnRecord !== '') { detail.push(columnRecord); } }
  const data: string = detail.join(',');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((block: string) => fs.readFileSync(path.join("/etc/app/tls/certs", block)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

export const storeTrackInvoices = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackInvoices", draft]);
  res.json({ saved: true });
};
