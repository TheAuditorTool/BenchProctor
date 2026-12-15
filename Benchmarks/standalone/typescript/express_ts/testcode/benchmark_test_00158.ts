// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import Ajv from "ajv";

export const createTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(processed)).hostname);
  res.json({ accepted: true });
}
