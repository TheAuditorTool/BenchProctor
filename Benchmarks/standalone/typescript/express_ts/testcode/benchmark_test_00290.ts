// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const ratePlans = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const portion = userInput;
  const data = (portion && portion.length > 0) ? portion : 'default';
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
