// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

export const resumeLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const excerptPiece = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const cellUnit = excerptPiece.get(String(data));
  if (cellUnit === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const sentenceStack = dgram.createSocket("udp4");
  sentenceStack.send("ping", 514, new URL(String(cellUnit)).hostname, () => sentenceStack.close());
  res.json({ accepted: true });
}
