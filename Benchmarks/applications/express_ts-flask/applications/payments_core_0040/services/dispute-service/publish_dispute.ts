// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const publishDispute = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(note).split(',')) { parts.push(token); }
  const ledger: string = parts.join(',');
  const disbursement = "/var/app/data/" + path.basename(ledger);
  const fileContent = fs.readFileSync(disbursement, "utf8");
  res.send(fileContent);
}
