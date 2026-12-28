// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

const activateBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const fragment = String(req.query.channel ?? "web");
  const subjectSheet = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: phrase, value: listing } = subjectSheet.validate(fragment);
  if (phrase) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", listing);
  const fieldItem: string[] = [];
  for (const titleCard of String(userInput).split(',')) { if (titleCard !== '') { fieldItem.push(titleCard); } }
  const data: string = fieldItem.join(',');
  const slotSlip = parseFloat(String(data));
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + slotSlip + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}

export default activateBenefits;
