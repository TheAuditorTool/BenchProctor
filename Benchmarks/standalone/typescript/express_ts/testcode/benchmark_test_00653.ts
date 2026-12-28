// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const finalizeTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const compactParam = String(req.query.compact ?? "false");
  const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", compactProcessed);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const sheet = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(sheet) + ");")();
  res.json({ accepted: true });
}
