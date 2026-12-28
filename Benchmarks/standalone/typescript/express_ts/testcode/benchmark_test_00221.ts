// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const resumePickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(req.query.city ?? "none");
  const pageBlock = /^[=+\-@\t\r]/.test(String(item)) ? "'" + String(item) : String(item);
  const element = '"' + pageBlock.replace(/"/g, '""') + '"';
  const cellStrip = [element, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", cellStrip + "\n");
  const blockPiece = new Map([["value", String(userInput)]]);
  const data = blockPiece.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
