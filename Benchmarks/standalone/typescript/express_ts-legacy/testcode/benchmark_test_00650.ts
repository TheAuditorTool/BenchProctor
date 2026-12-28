// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const prioritizeBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph: string[] = [];
  const reshapeLeaf = (remarkCard: string): void => { paragraph.push(remarkCard); };
  String(userInput).split("\n").forEach(reshapeLeaf);
  const data: string = paragraph.join("\n");
  const fragmentCard = parseFloat(String(data));
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + fragmentCard + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/prioritize", (req: Request, res: Response, next: NextFunction): void => { prioritizeBalances(req, res).catch(next); });
export default router;
