// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileProfile = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const parcel: string = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + parcel);
  res.json({ accepted: true });
}
