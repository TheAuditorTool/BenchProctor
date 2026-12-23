// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const compactThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const summary = _requestDoc.value;
  const addendum = (await Promise.all(String(summary).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const byline = destinations.get(String(addendum));
  if (byline === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.post(String(byline), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
