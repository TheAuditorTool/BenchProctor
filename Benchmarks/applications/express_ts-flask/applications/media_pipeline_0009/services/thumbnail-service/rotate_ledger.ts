// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const rotateLedger = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.accept as string) || "";
  const rendition = nodeUtil.format("%s", tagline);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + rendition);
  res.json({ accepted: true });
}
