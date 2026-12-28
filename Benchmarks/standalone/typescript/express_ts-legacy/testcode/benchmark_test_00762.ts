// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

export const confirmCategories = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.compact ?? "false");
  const cellLeaf = ["true", "1", "yes", "on"].includes(String(paragraph).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", cellLeaf);
  const page = String(userInput).split(',').filter((heading) => heading.length > 0);
  const data = page.join(' ');
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}
