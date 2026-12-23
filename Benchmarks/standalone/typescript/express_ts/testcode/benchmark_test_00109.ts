// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const finalizeLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  const memo = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
  res.json({ domain: memo }); return;
}
