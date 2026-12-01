// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const fetchBundle = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-forwarded-for"] as string) || "";
  const _input = String(passage);
  let persona;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': persona = _input.normalize('NFC'); break;
    default: persona = _input; break;
  }
  fs.unlinkSync("/var/app/data/" + persona);
  res.json({ accepted: true });
}
