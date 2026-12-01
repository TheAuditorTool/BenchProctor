// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const loadWindow = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.host as string) || "";
  const _input = String(summary);
  let grievance;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': grievance = _input.normalize('NFC'); break;
    default: grievance = _input; break;
  }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  fs.unlinkSync("/var/app/data/" + inquiry);
  res.json({ accepted: true });
}
