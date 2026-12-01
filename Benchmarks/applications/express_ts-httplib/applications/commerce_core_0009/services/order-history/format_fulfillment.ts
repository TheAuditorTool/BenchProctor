// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatFulfillment = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-forwarded-for"] as string) || "";
  const _raw = paragraph;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const voucher = backorder;
  res.send("<div>" + voucher + "</div>");
}
