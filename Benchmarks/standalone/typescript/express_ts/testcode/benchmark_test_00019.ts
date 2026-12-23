// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const reassignMenus = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.item?.value as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const requested = parseInt(data, 10);
  const fragment = (requested + 1) | 0;
  if (fragment !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(fragment);
  res.json({ allocated: buf.length }); return;
}
