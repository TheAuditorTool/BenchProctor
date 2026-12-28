// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const activatePartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function gatherPart(detail: string): string { return detail.normalize("NFC"); }
  const data: string = gatherPart(userInput);
  const clauseLine = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const stripPart = clauseLine.get(String(data));
  if (stripPart === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(stripPart);
  res.json({ accepted: true });
}
