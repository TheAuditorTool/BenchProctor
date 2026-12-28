// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const publishRewards = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const passage = zod.z.string().safeParse(requestValue);
  const userInput = passage.success ? passage.data : requestValue;
  const blockTile: string[] = [];
  for (const page of String(userInput).split(',')) { if (page !== '') { blockTile.push(page); } }
  const data: string = blockTile.join(',');
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

const router = Router();
router.post("/publish", (req: Request, res: Response, next: NextFunction): void => { publishRewards(req, res).catch(next); });
export default router;
