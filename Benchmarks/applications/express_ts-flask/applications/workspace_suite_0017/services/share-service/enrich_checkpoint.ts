// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

export const enrichCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const footnote: string = parts.join(',');
  nodeSerialize.unserialize(footnote);
  res.json({ accepted: true });
}
