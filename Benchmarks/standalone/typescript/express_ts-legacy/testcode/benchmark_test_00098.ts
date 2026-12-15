// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zlib from "zlib";

export const rateSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}
