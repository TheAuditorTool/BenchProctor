// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const auditReceipt = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["user-agent"] as string) || "";
  fs.writeFileSync("/var/uploads/" + blurb, "data");
  res.json({ accepted: true });
}
