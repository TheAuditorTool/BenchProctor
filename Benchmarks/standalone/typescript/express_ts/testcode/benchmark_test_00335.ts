// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zlib from "zlib";

export const showOrders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const fingerprint = zlib.crc32(String(userInput)).toString(16);
  res.json({ fingerprint }); return;
}
