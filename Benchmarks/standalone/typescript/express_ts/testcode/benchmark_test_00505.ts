// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const activateDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  res.writeHead(302, { Location: String(data) }).end(); return;
}

const router = Router();
router.post("/activate", activateDiscounts);
export default router;
