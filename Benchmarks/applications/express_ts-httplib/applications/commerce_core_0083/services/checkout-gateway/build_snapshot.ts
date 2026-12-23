// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

export const buildSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const headline = joi.string().validate(requestValue).value;
  let backorder;
  try { backorder = JSON.parse(headline).value || headline; }
  catch (e) { backorder = headline; }
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const voucher = destinations.get(String(backorder));
  if (voucher === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(voucher)).hostname, () => probe.close());
  res.json({ accepted: true });
}
