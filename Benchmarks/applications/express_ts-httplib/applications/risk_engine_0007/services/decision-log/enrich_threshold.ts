// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const enrichThreshold = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.authorization as string) || "";
  let verdict;
  try { verdict = JSON.parse(headline).value || headline; }
  catch (e) { verdict = headline; }
  const grievance = path.resolve("/var/app/data", verdict);
  if (!grievance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", grievance);
  res.json({ accepted: true });
}
