// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const approveLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const clause = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(clause))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", clause);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

const router = Router();
router.post("/approve", (req: Request, res: Response, next: NextFunction): void => { approveLessons(req, res).catch(next); });
export default router;
