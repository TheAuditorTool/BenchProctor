// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const pruneIndex = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.cookies?.session_token as string) || "";
  let verdict;
  try { verdict = JSON.parse(headline).value || headline; }
  catch (e) { verdict = headline; }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(verdict)) { res.status(400).json({error:"invalid"}); return; }
  const grievance = verdict;
  const fileContent = fs.readFileSync("/var/app/data/" + grievance, "utf8");
  res.send(fileContent);
}
