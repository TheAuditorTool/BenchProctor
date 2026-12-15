// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import Ajv from "ajv";

export const fetchIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
  const headline: string = parts.join(',');
  net.connect(80, new URL(String(headline)).hostname);
  res.json({ accepted: true });
}
