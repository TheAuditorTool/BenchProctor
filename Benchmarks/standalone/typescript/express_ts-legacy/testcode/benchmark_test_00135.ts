// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const assignBids = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(processed) + "\n");
  res.json({ accepted: true });
}

export default assignBids;
