// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const pauseMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const sheet = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sectionItem = sheet.get(String(data));
  if (sectionItem === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(sectionItem)).sendStatus(303); return;
}

const router = Router();
router.post("/pause", (req: Request, res: Response, next: NextFunction): void => { pauseMenus(req, res).catch(next); });
export default router;
