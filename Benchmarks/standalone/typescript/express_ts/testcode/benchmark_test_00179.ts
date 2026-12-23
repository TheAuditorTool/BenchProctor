// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import { Router } from "express";

const submitOrders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.payload as string) || "";
  const note = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(note)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", note);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

const router = Router();
router.post("/submit", submitOrders);
export default router;
