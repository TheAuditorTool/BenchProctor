// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import { Router } from "express";

const tallyWishlists = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const chunk = String(req.query.archived ?? "false");
  const clauseItem = ["true", "1", "yes", "on"].includes(String(chunk).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", clauseItem);
  const data = `${userInput}`;
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/tally", tallyWishlists);
export default router;
