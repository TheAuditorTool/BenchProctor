// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

const estimatePatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(req.query.source ?? "catalog");
  const segmentRow = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const subject = segmentRow.get(String(listing));
  if (subject === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Source", subject);
  const segment: string = String(userInput);
  const block: string[] = [];
  let stripLot = 0;
  while (stripLot < segment.length) { block.push(segment.slice(stripLot, stripLot + 4096)); stripLot += 4096; }
  const data: string = block.join('');
  http.get(data);
  res.json({ accepted: true });
}

export default estimatePatients;
