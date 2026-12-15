// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const buildDigest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.accept as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(headline) });
  const heading = options.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(heading)) { res.status(403).json({error:"forbidden"}); return; }
  const footnote = "/var/app/data/" + heading;
  fs.copyFileSync(footnote, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
