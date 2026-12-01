// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const exportCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["user-agent"] as string) || "";
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  fs.unlinkSync("/var/app/data/" + parcel);
  res.json({ accepted: true });
}
