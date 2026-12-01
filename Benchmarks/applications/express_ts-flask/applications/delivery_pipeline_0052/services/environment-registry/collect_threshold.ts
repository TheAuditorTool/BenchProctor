// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const collectThreshold = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.query.id as string) || "";
  const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
  const citation = tokens.join(' ');
  const fileContent = fs.readFileSync("/var/app/data/" + citation, "utf8");
  res.send(fileContent);
}
