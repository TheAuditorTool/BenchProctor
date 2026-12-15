// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const resolveDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const note = joi.string().validate(requestValue).value;
  const _input = String(note);
  let montage;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': montage = _input.normalize('NFC'); break;
    default: montage = _input; break;
  }
  const resolved = path.resolve("/var/app/data", montage);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = resolved;
  fs.writeFileSync(rendition, "data");
  res.json({ accepted: true });
}
