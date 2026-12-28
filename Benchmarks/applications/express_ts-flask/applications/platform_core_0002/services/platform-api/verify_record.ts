// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const verifyRecord = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.accept as string) || "";
  const tokens = String(subject).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  const handshake = "/var/app/data/" + path.basename(persona);
  fs.copyFileSync(handshake, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
