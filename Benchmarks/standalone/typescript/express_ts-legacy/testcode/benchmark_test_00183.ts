// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const rankContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(block))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", block);
  const data = String(userInput).replace(/\u0000/g, "");
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
