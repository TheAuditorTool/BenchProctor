// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const unlockTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portion = String(req.query.expanded ?? "true");
  const listingField = ["true", "1", "yes", "on"].includes(String(portion).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", listingField);
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
