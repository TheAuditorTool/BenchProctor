// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const archiveRecord = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body as string) || "";
  const wording = String(blurb).replace(/\u0000/g, "");
  fs.writeFileSync("/var/uploads/" + wording, "data");
  res.json({ accepted: true });
}
