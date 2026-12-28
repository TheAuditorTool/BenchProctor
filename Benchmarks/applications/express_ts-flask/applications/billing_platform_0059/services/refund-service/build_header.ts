// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

export const buildHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const wording = _requestDoc.value;
  const remittance = String(wording).replace(/\u0000/g, "");
  const _record = JSON.parse(remittance);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
