// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { NextFunction, Router } from "express";

const transferVehicles = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const segment = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(segment)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", segment);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

const router = Router();
router.post("/transfer", (req: Request, res: Response, next: NextFunction): void => { transferVehicles(req, res).catch(next); });
export default router;
