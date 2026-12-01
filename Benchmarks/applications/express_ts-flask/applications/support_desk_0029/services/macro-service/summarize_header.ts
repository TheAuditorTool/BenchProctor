// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const summarizeHeader = async (req: Request, res: Response): Promise<void> => {
  const transcript = process.env.SUPPORT_INPUT_0029 || "";
  const inquiry = String(transcript).replace(/\u0000/g, "");
  const grievance = "/var/app/data/" + path.basename(inquiry);
  fs.writeFileSync(grievance, "data");
  res.json({ accepted: true });
}
