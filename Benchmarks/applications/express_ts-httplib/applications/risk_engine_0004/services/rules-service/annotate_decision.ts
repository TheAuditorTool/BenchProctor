// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const annotateDecision = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const grievance: string = transform(subtitle);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + grievance);
  res.json({ accepted: true });
}
