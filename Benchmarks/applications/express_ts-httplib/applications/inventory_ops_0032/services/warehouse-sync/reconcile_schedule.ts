// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const reconcileSchedule = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body.multipart_field as string) || "";
  const _raw = preface;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  const restock = "/var/app/data/" + path.basename(backorder);
  fs.unlinkSync(restock);
  res.json({ accepted: true });
}
