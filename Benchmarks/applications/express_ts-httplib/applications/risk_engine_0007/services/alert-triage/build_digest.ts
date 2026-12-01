// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const buildDigest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body as string) || "";
  const verdict = nodeUtil.format("%s", headline);
  const fileContent = fs.readFileSync("/var/app/data/" + verdict, "utf8");
  res.send(fileContent);
}
