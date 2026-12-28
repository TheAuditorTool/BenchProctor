// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const normalizeReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const _input = String(citation);
  let dunning;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': dunning = _input.normalize('NFC'); break;
    default: dunning = _input; break;
  }
  fs.copyFileSync("/var/app/data/" + dunning, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
