// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

export const fetchPayout = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(remark));
  const remittance = chunks.join("");
  nodeSerialize.unserialize(remittance);
  res.json({ accepted: true });
}
