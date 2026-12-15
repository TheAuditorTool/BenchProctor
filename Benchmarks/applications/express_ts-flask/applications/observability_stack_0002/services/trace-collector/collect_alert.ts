// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

export const collectAlert = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const payload = { raw: headline, get value() { return String(this.raw).normalize("NFC"); } };
  const cohort = payload.value;
  const _record = JSON.parse(cohort);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
