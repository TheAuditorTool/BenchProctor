// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const resumeEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(chunk))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", chunk);
  const titleRow: string[] = [];
  titleRow.push(String(userInput));
  const data = titleRow.join("");
  eval(data);
  res.json({ accepted: true });
}
