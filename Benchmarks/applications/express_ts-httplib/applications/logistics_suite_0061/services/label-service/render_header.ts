// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const renderHeader = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.authorization as string) || "";
  const parcel = nodeUtil.format("%s", subject);
  fs.unlinkSync("/var/app/data/" + parcel);
  res.json({ accepted: true });
}
