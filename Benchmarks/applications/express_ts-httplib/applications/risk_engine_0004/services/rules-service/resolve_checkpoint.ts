// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.authorization as string) || "";
  const _input = String(subtitle);
  let grievance;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': grievance = _input.normalize('NFC'); break;
    default: grievance = _input; break;
  }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + grievance).on("error", () => res.status(404).end()).pipe(res); return;
}
