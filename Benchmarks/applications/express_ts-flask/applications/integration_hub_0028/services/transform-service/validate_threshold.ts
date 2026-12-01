// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["user-agent"] as string) || "";
  const pending: string[] = String(memo).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const handshake: string = collected.join(',');
  const footnote = "/var/app/data/" + path.basename(handshake);
  fs.unlinkSync(footnote);
  res.json({ accepted: true });
}
