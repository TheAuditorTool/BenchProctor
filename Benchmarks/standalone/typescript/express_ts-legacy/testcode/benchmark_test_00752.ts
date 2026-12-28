// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import Ajv from "ajv";

export const resumePayouts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const sheetLeaf = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheetLeaf);
  const userInput = sheetLeaf.value;
  const noteUnit = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = noteUnit.value;
  const quoteTile = parseFloat(String(data));
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + quoteTile + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}
