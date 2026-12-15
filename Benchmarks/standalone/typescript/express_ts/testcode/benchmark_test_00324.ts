// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";

const assignCampaigns = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body?.variables?.input) as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  req.app.locals.announcement = String(processed);
  res.json({ accepted: true });
}

const router = Router();
router.post("/assign", assignCampaigns);
export default router;
