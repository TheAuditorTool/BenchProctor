// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const extendFulfillments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const notice = String(data);
  if (!notice.startsWith("/") || notice.startsWith("//") || notice.includes("\\") || /[\x00-\x20]/.test(notice)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.status(302).set("Location", String(notice)).end(); return;
}
