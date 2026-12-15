// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const summarizeDelivery = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.query.id as string) || "";
  const bulletin = (/^([\s\S]*)$/.exec(String(transcript)) as RegExpExecArray)[1];
  const resolved = path.resolve("/var/app/data", bulletin);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const caption = resolved;
  fs.renameSync("/var/app/uploads/incoming.part", caption);
  res.json({ accepted: true });
}
