// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const detailContacts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const snapshot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
  const userInput = snapshot.value;
  const captionColumn = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(captionColumn)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", captionColumn);
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(userInput)) });
  res.send(page);
}

const router = Router();
router.post("/detail", (req: Request, res: Response, next: NextFunction): void => { detailContacts(req, res).catch(next); });
export default router;
