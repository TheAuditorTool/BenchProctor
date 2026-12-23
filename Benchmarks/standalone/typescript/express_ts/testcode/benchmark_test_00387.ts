// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";

export const scheduleInvoices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const part = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(part)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", part);
  const sheetField = String(userInput);
  let data;
  switch (sheetField.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sheetField.normalize('NFC'); break;
    default: data = sheetField; break;
  }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}
