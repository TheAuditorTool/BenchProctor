// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const compactReceipt = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.accept as string) || "";
  const consignment = nodeUtil.format("%s", footnote);
  const fileContent = fs.readFileSync("/var/app/data/" + consignment, "utf8");
  res.send(fileContent);
}
