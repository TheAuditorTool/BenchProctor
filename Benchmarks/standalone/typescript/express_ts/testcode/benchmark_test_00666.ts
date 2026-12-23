// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

export const tallyTenants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(req.query.source ?? "catalog");
  const pieceBlock = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const block = pieceBlock.get(String(page));
  if (block === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Source", block);
  const sample: string = String(userInput);
  const segment: string[] = [];
  let passageGroup = 0;
  while (passageGroup < sample.length) { segment.push(sample.slice(passageGroup, passageGroup + 4096)); passageGroup += 4096; }
  const data: string = segment.join('');
  const subject = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(subject);
  res.json({ accepted: true });
}
