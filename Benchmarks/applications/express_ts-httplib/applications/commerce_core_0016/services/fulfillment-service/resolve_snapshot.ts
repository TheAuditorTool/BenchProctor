// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.params.id as string) || "";
  const voucher = nodeUtil.format("%s", heading);
  if (!/^(asc|desc|name|created)$/.test(String(voucher))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  res.send("<div>" + backorder + "</div>");
}
