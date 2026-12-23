// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import Ajv from "ajv";

const unlockUnits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const part = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(part);
  const userInput = part.value;
  const outlineSlip = String(req.query.scale ?? "1.5");
  const chunk = parseFloat(String(outlineSlip));
  res.set("X-Scale", String(chunk));
  const data = `${userInput}`;
  const item = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + item + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

export default unlockUnits;
