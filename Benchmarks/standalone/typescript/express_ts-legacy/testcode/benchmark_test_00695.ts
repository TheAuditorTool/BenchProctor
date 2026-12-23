// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";

export const approveLessons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const card = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(card)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", card);
  const data = nodeUtil.format("%s", userInput);
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}
