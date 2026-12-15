// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const compactLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const rendition = [String(memo), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  const montage = rendition;
  fs.writeFileSync("/var/uploads/" + montage, "data");
  res.json({ accepted: true });
}
