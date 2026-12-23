// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const verifySummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const cohort: string = transform(remark);
  if (!/^(asc|desc|name|created)$/.test(String(cohort))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + cohort, "utf8");
  res.send(fileContent);
}
