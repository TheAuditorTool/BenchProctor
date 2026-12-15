// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const loadPolicy = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body as string) || "";
  const remittance = String(footnote).replace(/\u0000/g, "");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + remittance);
  res.json({ accepted: true });
}
