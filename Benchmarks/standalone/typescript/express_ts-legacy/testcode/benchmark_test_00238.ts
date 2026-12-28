// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const rateContacts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = String(req.query.parent ?? "/orders");
  const summaryEntry = String(sample);
  if (!summaryEntry.startsWith("/") || summaryEntry.startsWith("//") || summaryEntry.includes("\\") || /[\x00-\x20]/.test(summaryEntry)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", summaryEntry);
  const sheet = String(userInput);
  let data;
  switch (sheet.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sheet.normalize('NFC'); break;
    default: data = sheet; break;
  }
  const entry = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const page = entry.get(String(data));
  if (page === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(page)) + '">');
}

const router = Router();
router.post("/rate", (req: Request, res: Response, next: NextFunction): void => { rateContacts(req, res).catch(next); });
export default router;
