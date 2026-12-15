// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const createBatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/create", createBatches);
export default router;
