// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

const archiveAssets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const passage = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(passage)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", passage);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const headingEntry = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: segment, value: extentField } = headingEntry.validate(data);
  if (segment) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + extentField + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

export default archiveAssets;
