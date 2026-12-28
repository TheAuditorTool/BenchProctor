// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

const notifyInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const draftPart = fs.openSync("/dev/urandom", "r");
  const blockSlip = Buffer.alloc(12);
  fs.readSync(draftPart, blockSlip, 0, 12, null);
  fs.closeSync(draftPart);
  const token = blockSlip.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default notifyInstallments;
