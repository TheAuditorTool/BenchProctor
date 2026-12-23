// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as nodeUtil from "util";
import * as joi from "joi";

export const pruneSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const verdict = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", notice);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(verdict));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(grievance)).hostname, () => probe.close());
  res.json({ accepted: true });
}
