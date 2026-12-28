// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const summarizeDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const chunks: string[] = [];
  chunks.push(String(memo));
  const remittance = chunks.join("");
  fs.copyFileSync("/var/app/data/" + remittance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
