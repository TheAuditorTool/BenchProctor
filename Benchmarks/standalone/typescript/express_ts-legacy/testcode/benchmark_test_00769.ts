// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import Ajv from "ajv";

export const reassignDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(req.query.expanded ?? "true");
  const summaryCard = ["true", "1", "yes", "on"].includes(String(subject).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", summaryCard);
  const column: string = String(userInput);
  const piece: string[] = [];
  let fragment = 0;
  while (fragment < column.length) { piece.push(column.slice(fragment, fragment + 4096)); fragment += 4096; }
  const data: string = piece.join('');
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}
