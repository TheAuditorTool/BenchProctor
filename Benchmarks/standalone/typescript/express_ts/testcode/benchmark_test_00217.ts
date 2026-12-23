// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const resumeRefunds = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(chunk))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", chunk);
  const fieldSheet: string[] = [];
  fieldSheet.push(String(userInput));
  const data = fieldSheet.join("");
  const strip = parseFloat(String(data));
  eval(String(strip));
  res.json({ accepted: true });
}
