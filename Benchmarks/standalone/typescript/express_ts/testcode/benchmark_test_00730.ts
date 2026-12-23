// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const publishCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const textLeaf = snapshot.get(String(userInput));
  if (textLeaf === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(textLeaf)).sendStatus(303); return;
}

const router = Router();
router.post("/publish", publishCarts);
export default router;
