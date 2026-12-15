// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const loadDispute = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(headline)) { res.status(400).json({error:"invalid"}); return; }
  const ledger = headline;
  fs.unlinkSync("/var/app/data/" + ledger);
  res.json({ accepted: true });
}
