// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

export const exportCharge = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const tokens = String(caption).split(',').filter((t) => t.length > 0);
  const remittance = tokens.join(' ');
  const _record = JSON.parse(remittance);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
