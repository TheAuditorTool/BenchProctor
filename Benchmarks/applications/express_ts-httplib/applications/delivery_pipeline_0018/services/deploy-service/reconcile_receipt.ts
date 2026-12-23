// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileReceipt = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body as string) || "";
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + headline);
  res.json({ accepted: true });
}
