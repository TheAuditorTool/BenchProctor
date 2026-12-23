// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const restoreVehicles = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const part = userInput;
  const data = (part && part.length > 0) ? part : 'default';
  const recordPart = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(recordPart) + "\n");
  res.json({ accepted: true });
}
