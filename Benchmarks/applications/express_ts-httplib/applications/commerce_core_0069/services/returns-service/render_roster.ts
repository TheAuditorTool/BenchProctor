// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const renderRoster = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const chunks: string[] = [];
  chunks.push(String(citation));
  const voucher = chunks.join("");
  const backorder = "/var/app/data/" + path.basename(voucher);
  fs.renameSync("/var/app/uploads/incoming.part", backorder);
  res.json({ accepted: true });
}
