// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as nodeUtil from "util";
import { NextFunction, Router } from "express";

const notifyPromotions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifyPromotions(req, res).catch(next); });
export default router;
