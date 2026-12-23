// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { NextFunction, Router } from "express";

const closeGrants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const card = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(card))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", card);
  const partPage = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = partPage.value;
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

const router = Router();
router.post("/close", (req: Request, res: Response, next: NextFunction): void => { closeGrants(req, res).catch(next); });
export default router;
