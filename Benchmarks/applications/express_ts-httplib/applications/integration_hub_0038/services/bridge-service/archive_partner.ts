// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const archivePartner = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.payload as string) || "";
  const pending: string[] = String(passage).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const handshake: string = collected.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const caption = handshake;
  fs.unlinkSync("/var/app/data/" + caption);
  res.json({ accepted: true });
}
