// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const createLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const slot = String(data);
  if (!slot.startsWith("/") || slot.startsWith("//") || slot.includes("\\") || /[\x00-\x20]/.test(slot)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("Refresh", "0; url=" + String(slot)).end(); return;
}
