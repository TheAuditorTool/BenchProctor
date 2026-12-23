// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const loadThreshold = async (req: Request, res: Response): Promise<void> => {
  const passage = process.env.RISK_INPUT_0010 || "";
  const _input = String(passage);
  let verdict;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': verdict = _input.normalize('NFC'); break;
    default: verdict = _input; break;
  }
  fs.copyFileSync("/var/app/data/" + verdict, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
