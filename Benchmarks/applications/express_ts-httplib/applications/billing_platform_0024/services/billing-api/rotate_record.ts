// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const rotateRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const quotation = _requestDoc.value;
  const remittance = `${quotation}`;
  const dunning = "/var/app/data/" + path.basename(remittance);
  fs.renameSync("/var/app/uploads/incoming.part", dunning);
  res.json({ accepted: true });
}
