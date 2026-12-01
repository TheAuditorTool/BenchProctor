// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const summarizeDigest = async (req: Request, res: Response): Promise<void> => {
  const snippet = ((req as any).file?.originalname as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(snippet);
  const arrears: string = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(arrears))) { res.status(400).json({error:"invalid"}); return; }
  const remittance = arrears;
  fs.writeFileSync("/var/uploads/" + remittance, "data");
  res.json({ accepted: true });
}
