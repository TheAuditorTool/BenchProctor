// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const loadManifest = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body as string) || "";
  const consignment = "/var/app/data/" + path.basename(preface);
  fs.writeFileSync(consignment, "data");
  res.json({ accepted: true });
}
