// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const resolveReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
  const montage: string = parts.join(',');
  await fetch(String(montage), { redirect: "manual" });
  res.json({ accepted: true });
}
