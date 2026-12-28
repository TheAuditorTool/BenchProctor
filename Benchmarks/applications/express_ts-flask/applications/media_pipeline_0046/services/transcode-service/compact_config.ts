// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import Ajv from "ajv";

export const compactConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const montage = tokens.join(' ');
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const rendition = destinations.get(String(montage));
  if (rendition === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(rendition)).hostname);
  res.json({ accepted: true });
}
