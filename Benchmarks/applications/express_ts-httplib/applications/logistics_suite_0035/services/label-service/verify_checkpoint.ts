// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const verifyCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.host as string) || "";
  const parcel = `${phrase}`;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(parcel)) { res.status(403).json({error:"forbidden"}); return; }
  const consignment = "/var/app/data/" + parcel;
  fs.writeFileSync(consignment, "data");
  res.json({ accepted: true });
}
