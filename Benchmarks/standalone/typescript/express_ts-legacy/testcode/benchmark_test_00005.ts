// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const approvePositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(req.query.expanded ?? "true");
  const contentEntry = ["true", "1", "yes", "on"].includes(String(summary).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", contentEntry);
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

const router = Router();
router.post("/approve", (req: Request, res: Response, next: NextFunction): void => { approvePositions(req, res).catch(next); });
export default router;
