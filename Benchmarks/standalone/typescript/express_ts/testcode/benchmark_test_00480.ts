// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";

export const reassignDispatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = String(req.query.ratio ?? "0.5");
  const extentTile = parseFloat(String(part));
  res.set("X-Ratio", String(extentTile));
  const data = [String(userInput), ""].filter((chunk) => chunk.length > 0)[0] ?? "";
  const fragment = parseFloat(String(data));
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + fragment + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}
