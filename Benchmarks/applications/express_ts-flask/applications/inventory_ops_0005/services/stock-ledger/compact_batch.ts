// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const compactBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const restock: string = transform(remark);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(restock)) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + restock, "data");
  res.json({ accepted: true });
}
