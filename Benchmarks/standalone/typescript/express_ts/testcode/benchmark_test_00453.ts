// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const archiveBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(strip))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", strip);
  const data = `${userInput}`;
  const chunkColumn = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(chunkColumn) + ");")();
  res.json({ accepted: true });
}
