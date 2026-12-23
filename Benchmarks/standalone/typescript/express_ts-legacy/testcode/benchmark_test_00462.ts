// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const splitCredits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const extent = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = extent.value;
  let detailPart = (Date.now() % 2147483646) + 1;
  const gatherPanel = () => { detailPart = (detailPart * 48271) % 2147483647; return detailPart; };
  const token = gatherPanel().toString(36) + gatherPanel().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/split", (req: Request, res: Response, next: NextFunction): void => { splitCredits(req, res).catch(next); });
export default router;
