// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const reserveRatings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = String(req.query.board ?? "status");
  const stripRecord = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sheet = stripRecord.get(String(summary));
  if (sheet === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Board", sheet);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  http.get(data);
  res.json({ accepted: true });
}
