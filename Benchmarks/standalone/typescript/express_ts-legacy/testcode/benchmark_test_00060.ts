// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const updatePositions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/update", (req: Request, res: Response, next: NextFunction): void => { updatePositions(req, res).catch(next); });
export default router;
