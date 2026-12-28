// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const ratePlans = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:ratePlans"])).rows[0]?.value ?? "");
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = isoDompurify.sanitize(String(marked.parse(String(subtitleParam))));
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  const block: string[] = [];
  for (const extentSlip of String(userInput).split(',')) { if (extentSlip !== '') { block.push(extentSlip); } }
  const data: string = block.join(',');
  const processed = shared.sanitizeHtml(data);
  res.send("<div>" + processed + "</div>");
}

export const storeRatePlans = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:ratePlans", draft]);
  res.json({ saved: true });
};
