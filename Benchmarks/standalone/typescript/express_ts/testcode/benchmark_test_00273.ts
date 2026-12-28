// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const reopenDeposits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = new Map([["value", String(userInput)]]);
  const data = column.get("value") ?? "";
  const detailEntry = String(data);
  if (!detailEntry.startsWith("/") || detailEntry.startsWith("//") || detailEntry.includes("\\") || /[\x00-\x20]/.test(detailEntry)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.location(String(detailEntry)).sendStatus(303); return;
}
