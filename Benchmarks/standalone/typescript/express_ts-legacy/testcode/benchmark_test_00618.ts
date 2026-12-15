// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const resumeFulfillments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  req.session.data = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/resume", (req: Request, res: Response, next: NextFunction): void => { resumeFulfillments(req, res).catch(next); });
export default router;
