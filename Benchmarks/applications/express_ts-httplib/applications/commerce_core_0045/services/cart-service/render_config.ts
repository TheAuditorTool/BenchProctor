// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

export const renderConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const backorder = nodeUtil.format("%s", heading);
  const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  await fetch(String(voucher), { redirect: "manual" });
  res.json({ accepted: true });
}
