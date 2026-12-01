// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileThreshold = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.multipart_field as string) || "";
  const gauge = subtitle != null ? subtitle : '';
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(gauge)) { res.status(403).json({error:"forbidden"}); return; }
  const cohort = "/var/app/data/" + gauge;
  fs.unlinkSync(cohort);
  res.json({ accepted: true });
}
