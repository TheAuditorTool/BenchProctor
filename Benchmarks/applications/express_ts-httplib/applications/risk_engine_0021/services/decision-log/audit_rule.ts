// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const auditRule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const quotation = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(quotation) });
  const grievance = options.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(grievance)) { res.status(403).json({error:"forbidden"}); return; }
  const verdict = "/var/app/data/" + grievance;
  fs.renameSync("/var/app/uploads/incoming.part", verdict);
  res.json({ accepted: true });
}
