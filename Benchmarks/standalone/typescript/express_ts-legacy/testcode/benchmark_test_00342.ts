// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const notifyClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element: string[] = [];
  for (const tileCard of String(userInput).split(',')) { if (tileCard !== '') { element.push(tileCard); } }
  const data: string = element.join(',');
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
