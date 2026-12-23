// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import Ajv from "ajv";

export const planPrices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo: string[] = [];
  for (const noteBatch of String(userInput).split(',')) { if (noteBatch !== '') { memo.push(noteBatch); } }
  const data: string = memo.join(',');
  const part = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!part.success) { res.status(400).json({error:"invalid"}); return; }
  const notice = part.data;
  const cell = String(notice);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
