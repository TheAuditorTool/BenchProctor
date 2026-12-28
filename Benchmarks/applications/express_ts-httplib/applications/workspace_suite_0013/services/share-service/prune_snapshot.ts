// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const pruneSnapshot = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers["x-custom-header"] as string) || "";
  const memo = nodeUtil.format("%s", notice);
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + memo + "</div>");
}
