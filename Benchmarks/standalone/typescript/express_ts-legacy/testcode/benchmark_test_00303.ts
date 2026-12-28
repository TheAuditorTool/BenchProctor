// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const duplicateAddresses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(req.query.city ?? "none");
  const detailSlip = /^[=+\-@\t\r]/.test(String(summary)) ? "'" + String(summary) : String(summary);
  const slot = '"' + detailSlip.replace(/"/g, '""') + '"';
  const text = [slot, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", text + "\n");
  const data = Buffer.from(userInput, "base64").toString();
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
