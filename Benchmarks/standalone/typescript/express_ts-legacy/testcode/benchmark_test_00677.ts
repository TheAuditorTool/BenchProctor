// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import Ajv from "ajv";

export const listCredits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(row))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", row);
  const data = String(userInput).replace(/\u0000/g, "");
  const sheetPage = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + sheetPage + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}
