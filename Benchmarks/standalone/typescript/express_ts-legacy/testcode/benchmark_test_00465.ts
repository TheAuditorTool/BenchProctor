// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const publishTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = Buffer.from(userInput, "base64").toString();
  const block = String(req.query.city ?? "none");
  const sheetBatch = /^[=+\-@\t\r]/.test(String(block)) ? "'" + String(block) : String(block);
  const tile = '"' + sheetBatch.replace(/"/g, '""') + '"';
  const row = [tile, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
