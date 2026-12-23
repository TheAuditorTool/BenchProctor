// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

export const duplicateSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = String(req.query.section ?? "general");
  const detailCard = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(segment));
  res.set("X-Section", detailCard);
  const sample = userInput;
  const data = (sample && sample.length > 0) ? sample : 'default';
  const subject = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const listing = subject.get(String(data));
  if (listing === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const segmentEntry = dgram.createSocket("udp4");
  segmentEntry.send("ping", 514, new URL(String(listing)).hostname, () => segmentEntry.close());
  res.json({ accepted: true });
}
