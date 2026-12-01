// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const pruneHeader = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers["user-agent"] as string) || "";
  const [montage] = String(quotation).split(',');
  fs.writeFileSync("/var/uploads/" + montage, "data");
  res.json({ accepted: true });
}
