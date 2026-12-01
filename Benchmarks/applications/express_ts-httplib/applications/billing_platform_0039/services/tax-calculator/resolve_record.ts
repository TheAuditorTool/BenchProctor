// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveRecord = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.query.id as string) || "";
  const arrears = paragraph != null ? paragraph : '';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(arrears)) { res.status(400).json({error:"invalid"}); return; }
  const remittance = arrears;
  fs.unlinkSync("/var/app/data/" + remittance);
  res.json({ accepted: true });
}
