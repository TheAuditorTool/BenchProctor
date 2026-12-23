// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const estimateBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(req.query.scale ?? "1.5");
  const itemColumn = parseFloat(String(fragment));
  res.set("X-Scale", String(itemColumn));
  console.info("user action: " + String(userInput));
  res.json({ accepted: true });
}
