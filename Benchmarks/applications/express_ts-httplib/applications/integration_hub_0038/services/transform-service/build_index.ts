// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const buildIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const handshake = String(passage).split(",").map((part) => part.trim()).join(",");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(handshake)) { res.status(403).json({error:"forbidden"}); return; }
  const caption = "/var/app/data/" + handshake;
  fs.copyFileSync(caption, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
