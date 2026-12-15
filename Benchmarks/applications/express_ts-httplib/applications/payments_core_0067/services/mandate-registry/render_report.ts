// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const renderReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  const remittance = summary;
  fs.copyFileSync("/var/app/data/" + remittance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
