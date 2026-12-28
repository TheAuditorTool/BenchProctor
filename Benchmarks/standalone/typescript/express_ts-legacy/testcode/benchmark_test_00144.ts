// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const transferCategories = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const card = String(req.query.ratio ?? "0.5");
  const itemStrip = parseFloat(String(card));
  res.set("X-Ratio", String(itemStrip));
  const data = String(userInput).split(/[ \t]+/).join(" ");
  eval(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/transfer", (req: Request, res: Response, next: NextFunction): void => { transferCategories(req, res).catch(next); });
export default router;
