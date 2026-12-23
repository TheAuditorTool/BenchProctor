// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const restoreProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(req.query.back ?? "/");
  const quoteLot = String(snapshot);
  if (!quoteLot.startsWith("/") || quoteLot.startsWith("//") || quoteLot.includes("\\") || /[\x00-\x20]/.test(quoteLot)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", quoteLot);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.status(302).set("Location", String(data)).end(); return;
}
