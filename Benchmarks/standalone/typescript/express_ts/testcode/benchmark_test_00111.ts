// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const reassignMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = String(req.query.expanded ?? "true");
  const partField = ["true", "1", "yes", "on"].includes(String(column).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", partField);
  const sheet = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = sheet.value;
  eval(data);
  res.json({ accepted: true });
}
