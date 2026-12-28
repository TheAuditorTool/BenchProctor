// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

export const reconcileRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const voucher = nodeUtil.format("%s", wording);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const backorder = destinations.get(String(voucher));
  if (backorder === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(backorder), { redirect: "manual" });
  res.json({ accepted: true });
}
