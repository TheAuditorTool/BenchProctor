// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as joi from "joi";

export const validateReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const persona = String(citation).replace(/\u0000/g, "");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const preface = destinations.get(String(persona));
  if (preface === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(preface)).hostname);
  res.json({ accepted: true });
}
