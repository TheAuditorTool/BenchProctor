// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import Handlebars from "handlebars";

const trackFulfillments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

const router = Router();
router.post("/track", (req: Request, res: Response, next: NextFunction): void => { trackFulfillments(req, res).catch(next); });
export default router;
