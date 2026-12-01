// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const pruneLedger = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-custom-header"] as string) || "";
  const parcel = String(heading).slice(0, 200);
  const consignment = "/var/app/data/" + path.basename(parcel);
  fs.unlinkSync(consignment);
  res.json({ accepted: true });
}
