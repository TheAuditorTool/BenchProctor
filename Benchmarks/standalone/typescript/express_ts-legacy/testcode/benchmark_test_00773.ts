// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const batchWarranties = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(req.query.back ?? "/");
  const cardPage = String(portion);
  if (!cardPage.startsWith("/") || cardPage.startsWith("//") || cardPage.includes("\\") || /[\x00-\x20]/.test(cardPage)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", cardPage);
  const data = userInput != null ? userInput : '';
  res.status(302).set("Location", String(data)).end(); return;
}

const router = Router();
router.post("/batch", (req: Request, res: Response, next: NextFunction): void => { batchWarranties(req, res).catch(next); });
export default router;
