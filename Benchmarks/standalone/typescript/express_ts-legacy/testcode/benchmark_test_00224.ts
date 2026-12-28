// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

export const estimatePrices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const paragraph = userInput;
  const data = (paragraph && paragraph.length > 0) ? paragraph : 'default';
  const partPanel = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: page, value: excerptCard } = partPanel.validate(data);
  if (page) { res.status(400).json({error:"invalid"}); return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + excerptCard + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}
