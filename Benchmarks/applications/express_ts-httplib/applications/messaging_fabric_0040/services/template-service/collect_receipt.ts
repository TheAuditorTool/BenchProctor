// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const collectReceipt = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.query.id as string) || "";
  const _input = String(preface);
  let bulletin;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': bulletin = _input.normalize('NFC'); break;
    default: bulletin = _input; break;
  }
  fs.copyFileSync("/var/app/data/" + bulletin, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
