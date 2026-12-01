// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const formatProfile = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.cookies?.session_token as string) || "";
  const wording = "/var/app/data/" + path.basename(excerpt);
  fs.writeFileSync(wording, "data");
  res.json({ accepted: true });
}
