// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const publishRecord = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(preface) });
  const inquiry = options.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(inquiry)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + inquiry;
  fs.unlinkSync(grievance);
  res.json({ accepted: true });
}
