// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

export const splitLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(req.query.scale ?? "1.5");
  const rowExtent = parseFloat(String(detail));
  res.set("X-Scale", String(rowExtent));
  const data = String(userInput).replace(/\u0000/g, "");
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}
