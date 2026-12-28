// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const archiveEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(userInput).split(',').filter((fieldUnit) => fieldUnit.length > 0);
  const data = title.join(' ');
  const fingerprint = crypto.createHash("blake2b512").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}
