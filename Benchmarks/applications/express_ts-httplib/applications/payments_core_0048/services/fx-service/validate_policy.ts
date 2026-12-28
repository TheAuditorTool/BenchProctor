// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as zod from "zod";

export const validatePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const disbursement = nodeUtil.format("%s", tagline);
  let ledger = "";
  try { ledger = fs.realpathSync(path.resolve("/var/app/data", disbursement)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!ledger.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(ledger);
  res.json({ accepted: true });
}
