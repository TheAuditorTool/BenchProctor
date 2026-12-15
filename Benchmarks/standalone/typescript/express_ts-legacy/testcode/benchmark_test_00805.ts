// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const reopenStores = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
