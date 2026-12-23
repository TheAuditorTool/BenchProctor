// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const showBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel: string[] = [];
  panel.push(String(userInput));
  const data = panel.join("");
  const segmentRow = parseFloat(String(data));
  req.session.data = String(segmentRow);
  res.json({ accepted: true });
}

const router = Router();
router.post("/show", showBenefits);
export default router;
