// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";
import lodash from "lodash";

const submitAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/submit", submitAppointments);
export default router;
