// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const annotateDecision = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const quotation = _requestDoc.value;
  const _raw = quotation;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const verdict = grievance;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + verdict);
  res.json({ accepted: true });
}
