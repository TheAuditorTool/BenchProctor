// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const formatSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const backorder = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const voucher = destinations.get(String(backorder));
  if (voucher === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(voucher), { redirect: "manual" });
  res.json({ accepted: true });
}
