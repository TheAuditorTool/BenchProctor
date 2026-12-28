// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";

export const resumeParcels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const posting = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(posting))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", posting);
  const fragmentPanel: string[] = [];
  fragmentPanel.push(String(userInput));
  const data = fragmentPanel.join("");
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}
