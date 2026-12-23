// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const estimateCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const section = String(req.query.expanded ?? "true");
  const pieceBlock = ["true", "1", "yes", "on"].includes(String(section).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", pieceBlock);
  const data = userInput != null ? userInput : '';
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

export default estimateCarts;
