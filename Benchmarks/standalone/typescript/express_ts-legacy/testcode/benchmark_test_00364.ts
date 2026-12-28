// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import Ajv from "ajv";

export const suspendWarranties = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const paragraph = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(paragraph);
  const userInput = paragraph.value;
  const chunkField = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = chunkField.value;
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}
