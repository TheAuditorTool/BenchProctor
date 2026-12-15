// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(headline) });
  const ledger = options.value;
  if (!/^(asc|desc|name|created)$/.test(String(ledger))) { res.status(400).json({error:"invalid"}); return; }
  const remittance = ledger;
  fs.createReadStream("/var/app/data/" + remittance).on("error", () => res.status(404).end()).pipe(res); return;
}
