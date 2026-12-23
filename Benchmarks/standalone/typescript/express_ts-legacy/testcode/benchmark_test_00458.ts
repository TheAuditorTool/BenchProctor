// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const archiveEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(userInput);
  let data;
  switch (row.startsWith('{') ? 'json' : 'text') {
    case 'json': data = row.normalize('NFC'); break;
    default: data = row; break;
  }
  res.writeHead(302, { Location: String(data) }).end(); return;
}
