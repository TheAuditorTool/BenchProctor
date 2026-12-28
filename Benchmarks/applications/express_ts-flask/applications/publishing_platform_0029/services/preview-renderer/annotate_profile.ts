// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

export const annotateProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(tagline));
  const byline = chunks.join("");
  const _record = JSON.parse(byline);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
