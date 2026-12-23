// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";

const reviewCustomers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const row = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = row.value;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

export default reviewCustomers;
