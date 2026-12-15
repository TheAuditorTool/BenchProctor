// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const resumePeriods = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
