// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const holdPromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = segment;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const remarkBatch = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  childProcess.execFileSync(process.execPath, ["-e", String(remarkBatch)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
