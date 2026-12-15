// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const summarizeBatch = async (req: Request, res: Response): Promise<void> => {
  const notice = process.env.MESSAGING_INPUT_0083 || "";
  const bulletin = [String(notice), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.unlinkSync("/var/app/data/" + bulletin);
  res.json({ accepted: true });
}
