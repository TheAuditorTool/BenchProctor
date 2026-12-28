// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import Ajv from "ajv";

export const confirmShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let extentPart = "";
  try { const segment = new URL(String(memo)); extentPart = segment.protocol + "//" + segment.hostname + ":" + (segment.port || (segment.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(extentPart)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", memo);
  const excerpt = dgram.createSocket("udp4");
  excerpt.send("ping", 514, new URL(String(userInput)).hostname, () => excerpt.close());
  res.json({ accepted: true });
}
