// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const reconcileGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const section = String(req.query.scale ?? "1.5");
  const portionExtent = parseFloat(String(section));
  res.set("X-Scale", String(portionExtent));
  const sheet = String(userInput).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(sheet));
  res.json({ accepted: true });
}

export default reconcileGrants;
