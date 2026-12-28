// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const duplicateDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(slot)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", slot);
  const summaryRow = String(userInput);
  const summary = Object.freeze({ payload: summaryRow, size: Buffer.byteLength(summaryRow) });
  if (summary.size > 1048576) { throw new RangeError("payload too large"); }
  const data = summary.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
