// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const summarizeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const verdict = (/^([\s\S]*)$/.exec(String(paragraph)) as RegExpExecArray)[1];
  const grievance = "/var/app/data/" + path.basename(verdict);
  fs.copyFileSync(grievance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
