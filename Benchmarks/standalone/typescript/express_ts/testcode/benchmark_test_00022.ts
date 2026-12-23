// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";

const splitClinics = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const postingUnit = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(postingUnit)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", postingUnit);
  const sample = String(userInput);
  let data;
  switch (sample.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sample.normalize('NFC'); break;
    default: data = sample; break;
  }
  const item = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + item + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

export default splitClinics;
