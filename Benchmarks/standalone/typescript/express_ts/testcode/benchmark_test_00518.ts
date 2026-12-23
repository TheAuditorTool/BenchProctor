// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const confirmAddresses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const slot = String(req.query.team ?? "none");
  const blockLine = /^[=+\-@\t\r]/.test(String(slot)) ? "'" + String(slot) : String(slot);
  const column = '"' + blockLine.replace(/"/g, '""') + '"';
  const text = [column, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", text + "\n");
  const quote = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = quote.value;
  const pieceItem = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: remark, value: title } = pieceItem.validate(data);
  if (remark) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(title);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
