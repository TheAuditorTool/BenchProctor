// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const rankStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(req.query.city ?? "none");
  const paragraphRecord = /^[=+\-@\t\r]/.test(String(item)) ? "'" + String(item) : String(item);
  const section = '"' + paragraphRecord.replace(/"/g, '""') + '"';
  const excerpt = [section, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", excerpt + "\n");
  const snapshot = new Map([["value", String(userInput)]]);
  const data = snapshot.get("value") ?? "";
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
