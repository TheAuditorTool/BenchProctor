// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import { NextFunction, Router } from "express";

const priceVisits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + processed + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/price/:id", (req: Request, res: Response, next: NextFunction): void => { priceVisits(req, res).catch(next); });
export default router;
