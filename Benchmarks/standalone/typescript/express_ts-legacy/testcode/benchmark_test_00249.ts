// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as zod from "zod";

export const holdOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(phrase)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", phrase);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  let quoteTile = "";
  try { quoteTile = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!quoteTile.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(quoteTile, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
