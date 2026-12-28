// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const pruneBundle = async (req: Request, res: Response): Promise<void> => {
  const subject = process.env.SHIPPING_INPUT_0061 || "";
  const parcel = `${subject}`;
  const consignment = path.resolve("/var/app/data", parcel);
  if (!consignment.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(consignment);
  res.json({ accepted: true });
}
