// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";

export const reviewWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const summaryUnit = crypto.getRandomValues(new Uint8Array(12));
  const cellSheet = Buffer.from(summaryUnit);
  const token = cellSheet.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
