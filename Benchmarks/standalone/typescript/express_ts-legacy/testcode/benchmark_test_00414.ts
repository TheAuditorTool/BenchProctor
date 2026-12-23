// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const publishPickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = String(req.query.back ?? "/");
  const postingGroup = String(content);
  if (!postingGroup.startsWith("/") || postingGroup.startsWith("//") || postingGroup.includes("\\") || /[\x00-\x20]/.test(postingGroup)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", postingGroup);
  const data = String(userInput).replace(/\u0000/g, "");
  const item = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const page = item.get(String(data));
  if (page === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.redirect(page);
}

const router = Router();
router.post("/publish/:id", (req: Request, res: Response, next: NextFunction): void => { publishPickups(req, res).catch(next); });
export default router;
