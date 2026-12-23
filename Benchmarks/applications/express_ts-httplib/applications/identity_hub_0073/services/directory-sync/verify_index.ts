// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const verifyIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const citation = _requestDoc.value;
  const persona = citation != null ? citation : '';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
  res.send(fileContent);
}
