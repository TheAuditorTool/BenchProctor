// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";
import { Router } from "express";

const transferSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((subject) => subject.trim()).join(",");
  crypto.createHash("sha256").update(data).digest("hex");
  res.json({ accepted: true });
}

const router = Router();
router.post("/transfer", transferSegments);
export default router;
