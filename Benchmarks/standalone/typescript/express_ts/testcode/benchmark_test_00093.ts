// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";

export const reconcileTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function arrangeBatch(chunk: string): string { return chunk.normalize("NFC"); }
  const data: string = arrangeBatch(userInput);
  const clauseItem = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + clauseItem + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}
