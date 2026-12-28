// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";

export const duplicateAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const passage = zod.z.string().safeParse(requestValue);
  const userInput = passage.success ? passage.data : requestValue;
  const itemSheet: string[] = [];
  for (const clause of String(userInput).split(',')) { if (clause !== '') { itemSheet.push(clause); } }
  const data: string = itemSheet.join(',');
  const stripPart = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + stripPart + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}
