// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const reserveTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const snapshot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
  const userInput = snapshot.value;
  const itemField = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(itemField)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", itemField);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(userInput)) });
  res.send(page);
}

const router = Router();
router.post("/reserve", (req: Request, res: Response, next: NextFunction): void => { reserveTours(req, res).catch(next); });
export default router;
