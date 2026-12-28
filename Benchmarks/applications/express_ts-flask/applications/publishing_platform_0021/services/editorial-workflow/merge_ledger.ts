// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const mergeLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const byline = preface != null ? preface : '';
  let addendum = "";
  try { addendum = fs.realpathSync(path.resolve("/var/app/data", byline)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!addendum.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(addendum, "data");
  res.json({ accepted: true });
}
