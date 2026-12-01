// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const buildWindow = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.field as string) || "";
  const arrears = String(snippet).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(arrears)) { res.status(400).json({error:"invalid"}); return; }
  const remittance = arrears;
  fs.unlinkSync("/var/app/data/" + remittance);
  res.json({ accepted: true });
}
