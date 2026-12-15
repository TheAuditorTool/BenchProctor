// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

export const exportFulfillment = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  const voucher = nodeUtil.format("%s", snippet);
  await fetch(String(voucher), { redirect: "manual" });
  res.json({ accepted: true });
}
