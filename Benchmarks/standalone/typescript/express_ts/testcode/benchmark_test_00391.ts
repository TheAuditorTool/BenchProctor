// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const trackProducts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const requested = parseInt(data, 10);
  const paragraph = (requested + 1) | 0;
  const buf = Buffer.alloc(paragraph);
  res.json({ allocated: buf.length }); return;
}
