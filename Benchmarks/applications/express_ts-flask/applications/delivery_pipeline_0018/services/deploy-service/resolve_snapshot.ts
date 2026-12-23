// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const tagline: string = normalize(headline);
  const _record = JSON.parse(tagline);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
