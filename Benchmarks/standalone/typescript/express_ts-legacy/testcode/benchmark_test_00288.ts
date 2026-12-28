// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as joi from "joi";

export const resumeInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = String(req.query.chapter ?? "intro");
  const subjectUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(segment));
  res.set("X-Chapter", subjectUnit);
  const clause: string[] = [];
  for (const detail of String(userInput).split(',')) { if (detail !== '') { clause.push(detail); } }
  const data: string = clause.join(',');
  const detailPart = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const paragraphBatch = detailPart.get(String(data));
  if (paragraphBatch === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(paragraphBatch)).hostname);
  res.json({ accepted: true });
}
