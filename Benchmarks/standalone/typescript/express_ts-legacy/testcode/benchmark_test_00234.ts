// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import Ajv from "ajv";

export const cancelCredits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(subject))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", subject);
  const rowLeaf = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = rowLeaf;
  const column = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(column));
  res.json({ accepted: true });
}
