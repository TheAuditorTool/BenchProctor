// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const summarizeCanary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.authorization as string) || "";
  const heading = passage != null ? passage : '';
  const excerpt = "/var/app/data/" + path.basename(heading);
  fs.writeFileSync(excerpt, "data");
  res.json({ accepted: true });
}
