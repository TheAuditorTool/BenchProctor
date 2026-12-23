// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const duplicateMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.writeHead(302, { Location: String(data) }).end(); return;
}

const router = Router();
router.post("/duplicate", duplicateMemberships);
export default router;
