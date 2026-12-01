// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const buildCanary = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body?.field as string) || "";
  const footnote = `${note}`;
  const preface = "/var/app/data/" + path.basename(footnote);
  fs.writeFileSync(preface, "data");
  res.json({ accepted: true });
}
