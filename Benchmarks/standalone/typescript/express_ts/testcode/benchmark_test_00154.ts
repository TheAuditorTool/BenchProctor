// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const splitRatings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const content = String(req.query.parent ?? "/orders");
  const pageBatch = String(content);
  if (!pageBatch.startsWith("/") || pageBatch.startsWith("//") || pageBatch.includes("\\") || /[\x00-\x20]/.test(pageBatch)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", pageBatch);
  const phrase = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = phrase.value;
  res.writeHead(302, { Location: String(data) }).end(); return;
}
