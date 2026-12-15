// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { NextFunction, Router } from "express";

const extendRefunds = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.payload as string) || "";
  const data = `${userInput}`;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(data) + "</section>"); return;
}

const router = Router();
router.post("/extend", (req: Request, res: Response, next: NextFunction): void => { extendRefunds(req, res).catch(next); });
export default router;
