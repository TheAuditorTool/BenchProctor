// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const auditOrder = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.payload as string) || "";
  const voucher = nodeUtil.format("%s", transcript);
  res.send("<div>" + voucher + "</div>");
}
