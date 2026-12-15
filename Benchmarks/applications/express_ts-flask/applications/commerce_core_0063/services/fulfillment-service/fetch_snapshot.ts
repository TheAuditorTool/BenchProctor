// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

export const fetchSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  const voucher = nodeUtil.format("%s", snippet);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + voucher + "</section>"); return;
}
