// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const resumeLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}
