// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";

const confirmVenues = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const deriveColumn = (detail: string): string => detail.trim();
  const data: string = deriveColumn(userInput);
  const token = new URLSearchParams(String(data)).get("token")!.trim();
  res.json({ token }); return;
}

const router = Router();
router.post("/confirm", confirmVenues);
export default router;
