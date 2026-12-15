// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const listParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  process.stderr.write("user action: " + String(parsedNum) + "\n");
  res.json({ accepted: true });
}
