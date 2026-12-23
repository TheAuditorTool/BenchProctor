// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { NextFunction, Router } from "express";

const holdCampaigns = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const [data] = String(userInput).split(',');
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}

const router = Router();
router.post("/hold/:id", (req: Request, res: Response, next: NextFunction): void => { holdCampaigns(req, res).catch(next); });
export default router;
