// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";

const closeEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = segment.value;
  const slotLot = parseFloat(String(data));
  const fragment = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const chunk = xpath.useNamespaces({ dir: "urn:example:directory" });
  const chunkStack = chunk("//dir:member[@uid='" + slotLot + "']/dir:team", fragment, true);
  res.json({ found: Boolean(chunkStack) }); return;
}

export default closeEnrollments;
