// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

const confirmListings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memoRecord = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = memoRecord.value;
  const item = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const segment = xpath.useNamespaces({ dir: "urn:example:directory" });
  const part = segment("//dir:member[@uid='" + data + "']/dir:team", item, true);
  res.json({ found: Boolean(part) }); return;
}

export default confirmListings;
