// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const verifyPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(excerpt);
  let backorder;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': backorder = _input.normalize('NFC'); break;
    default: backorder = _input; break;
  }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(backorder)) { res.status(403).json({error:"forbidden"}); return; }
  const voucher = "/var/app/data/" + backorder;
  fs.writeFileSync(voucher, "data");
  res.json({ accepted: true });
}
