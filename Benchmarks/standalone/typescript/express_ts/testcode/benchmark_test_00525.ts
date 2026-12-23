// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import Ajv from "ajv";

export const splitTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const chunk = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(chunk);
  const userInput = chunk.value;
  const passageLine = String(req.query.scale ?? "1.5");
  const segment = parseFloat(String(passageLine));
  res.set("X-Scale", String(segment));
  const data = `${userInput}`;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}
