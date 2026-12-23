// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const publishLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const verdict: string = normalize(paragraph);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(verdict)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + verdict, "utf8");
  res.send(fileContent);
}
