// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";

const confirmAppointments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const heading = userInput;
  const data = (heading && heading.length > 0) ? heading : 'default';
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}

export default confirmAppointments;
