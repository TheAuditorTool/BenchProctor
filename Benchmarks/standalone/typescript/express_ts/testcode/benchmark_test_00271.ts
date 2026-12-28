// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zlib from "zlib";
import Ajv from "ajv";

export const estimateTransfers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const deriveRecord = (phrase: string): string => phrase.trim();
  const data: string = deriveRecord(userInput);
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}
