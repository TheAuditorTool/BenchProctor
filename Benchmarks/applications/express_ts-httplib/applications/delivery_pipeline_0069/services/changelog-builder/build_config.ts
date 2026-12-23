// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

export const buildConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(snippet));
  const note = chunks.join("");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const transcript = destinations.get(String(note));
  if (transcript === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(transcript);
  res.json({ accepted: true });
}
