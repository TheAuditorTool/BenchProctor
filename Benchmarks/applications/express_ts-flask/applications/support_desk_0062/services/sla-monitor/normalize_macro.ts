// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const normalizeMacro = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["x-custom-header"] as string) || "";
  const formData = Object.freeze({ payload: blurb });
  const inquiry = formData.payload;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(inquiry)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + inquiry;
  fs.unlinkSync(grievance);
  res.json({ accepted: true });
}
