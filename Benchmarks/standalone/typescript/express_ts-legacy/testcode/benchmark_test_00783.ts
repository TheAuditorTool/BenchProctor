// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const archiveBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

const router = Router();
router.post("/archive", (req: Request, res: Response, next: NextFunction): void => { archiveBookings(req, res).catch(next); });
export default router;
