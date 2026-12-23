// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { NextFunction, Router } from "express";

const rateProposals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const detail = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = detail;
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}

const router = Router();
router.post("/rate/:id", (req: Request, res: Response, next: NextFunction): void => { rateProposals(req, res).catch(next); });
export default router;
