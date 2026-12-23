// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const rotateReceipt = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body as string) || "";
  const phrase = nodeUtil.format("%s", passage);
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + phrase + "</div>");
}
