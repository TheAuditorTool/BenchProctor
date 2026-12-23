// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as nodeUtil from "util";
import * as zod from "zod";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const estimateCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(req.query.timezone ?? "UTC");
  const fragmentPiece = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(card);
  if (!fragmentPiece.success) { res.status(400).json({error:"invalid"}); return; }
  const summary = fragmentPiece.data;
  res.set("X-Timezone", summary);
  const data = nodeUtil.format("%s", userInput);
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/estimate", (req: Request, res: Response, next: NextFunction): void => { estimateCarriers(req, res).catch(next); });
export default router;
