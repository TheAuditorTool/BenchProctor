// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { NextFunction, Router } from "express";

const tallyDrivers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const clause = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + clause + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyDrivers(req, res).catch(next); });
export default router;
