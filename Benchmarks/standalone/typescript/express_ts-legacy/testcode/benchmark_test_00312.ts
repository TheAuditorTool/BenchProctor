// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const extendProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topicRecord = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(topicRecord))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", topicRecord);
  const data = String(userInput).replace(/\u0000/g, "");
  const posting = parseFloat(String(data));
  console.info("user action: " + String(posting));
  res.json({ accepted: true });
}
