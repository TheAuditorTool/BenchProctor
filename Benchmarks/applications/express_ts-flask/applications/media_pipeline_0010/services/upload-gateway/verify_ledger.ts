// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const verifyLedger = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.query.id as string) || "";
  const _input = String(phrase);
  let rendition;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': rendition = _input.normalize('NFC'); break;
    default: rendition = _input; break;
  }
  const montage = "/var/app/data/" + path.basename(rendition);
  fs.renameSync("/var/app/uploads/incoming.part", montage);
  res.json({ accepted: true });
}
