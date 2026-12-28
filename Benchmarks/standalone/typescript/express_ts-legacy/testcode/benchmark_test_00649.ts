// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import { NextFunction, Router } from "express";

const scheduleEstimates = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const caption = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(caption)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", caption);
  const gatherPanel = (portionPanel: string): string => portionPanel.trim();
  const data: string = gatherPanel(userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

const router = Router();
router.post("/schedule", (req: Request, res: Response, next: NextFunction): void => { scheduleEstimates(req, res).catch(next); });
export default router;
