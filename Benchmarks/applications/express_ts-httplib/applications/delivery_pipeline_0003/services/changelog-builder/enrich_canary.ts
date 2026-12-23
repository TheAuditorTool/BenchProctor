// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const enrichCanary = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body as string) || "";
  const notice = path.resolve("/var/app/data", caption);
  if (!notice.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", notice);
  res.json({ accepted: true });
}
