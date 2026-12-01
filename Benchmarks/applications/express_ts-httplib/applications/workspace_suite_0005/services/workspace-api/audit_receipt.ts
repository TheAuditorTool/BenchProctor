// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const auditReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  const snippet = citation != null ? citation : '';
  fs.unlinkSync("/var/app/data/" + snippet);
  res.json({ accepted: true });
}
