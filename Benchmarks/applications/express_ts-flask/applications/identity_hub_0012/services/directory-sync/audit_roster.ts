// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const auditRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const persona = String(passage).split(/[ \t]+/).join(" ");
  const summary = "/var/app/data/" + path.basename(persona);
  fs.copyFileSync(summary, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
