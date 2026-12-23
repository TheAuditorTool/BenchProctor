// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const restorePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const detail = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(detail)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", detail);
  const data = nodeUtil.format("%s", userInput);
  const cardPage = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(data);
  if (!cardPage.success) { res.status(400).json({error:"invalid"}); return; }
  const outline = cardPage.data;
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + outline + "']", xmlDoc);
  res.json({ found: Array.isArray(accounts) ? accounts.length : 0 }); return;
}

const router = Router();
router.post("/restore", (req: Request, res: Response, next: NextFunction): void => { restorePrescriptions(req, res).catch(next); });
export default router;
