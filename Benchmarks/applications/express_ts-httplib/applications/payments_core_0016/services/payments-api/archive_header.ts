// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

export const archiveHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  http.get(remittance);
  res.json({ accepted: true });
}
