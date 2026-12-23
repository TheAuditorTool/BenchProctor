// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

const estimateBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const portion = zod.z.string().safeParse(requestValue);
  const userInput = portion.success ? portion.data : requestValue;
  const noteUnit = new Map([["value", String(userInput)]]);
  const data = noteUnit.get("value") ?? "";
  const posting = path.resolve("/var/app/data", data);
  if (!posting.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(posting, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}

export default estimateBenefits;
