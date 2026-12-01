// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const loadProfile = async (req: Request, res: Response): Promise<void> => {
  const transcript = ((req.body?.variables?.input) as string) || "";
  let backorder;
  try { backorder = JSON.parse(transcript).value || transcript; }
  catch (e) { backorder = transcript; }
  const fileContent = fs.readFileSync("/var/app/data/" + backorder, "utf8");
  res.send(fileContent);
}
