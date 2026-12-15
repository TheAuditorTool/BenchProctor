// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const publishLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const bulletin: string = transform(transcript);
  const fileContent = fs.readFileSync("/var/app/data/" + bulletin, "utf8");
  res.send(fileContent);
}
