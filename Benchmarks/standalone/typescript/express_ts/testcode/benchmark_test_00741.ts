// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

export const restoreBookings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const chunk = String(req.query.channel ?? "web");
  const sheetField = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: memo, value: phrase } = sheetField.validate(chunk);
  if (memo) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", phrase);
  const posting: string[] = [];
  for (const draftPiece of String(userInput).split(',')) { if (draftPiece !== '') { posting.push(draftPiece); } }
  const data: string = posting.join(',');
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}
