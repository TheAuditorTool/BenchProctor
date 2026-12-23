// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

export const prioritizeVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const summary = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const itemField = summary.get(String(data));
  if (itemField === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const card = dgram.createSocket("udp4");
  card.send("ping", 514, new URL(String(itemField)).hostname, () => card.close());
  res.json({ accepted: true });
}
