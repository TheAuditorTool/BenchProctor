// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const exportReport = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.origin as string) || "";
  const bulletin = String(subtitle).split(/[ \t]+/).join(" ");
  const transcript = "/var/app/data/" + path.basename(bulletin);
  fs.writeFileSync(transcript, "data");
  res.json({ accepted: true });
}
