// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import { NextFunction, Router } from "express";

const planAllocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(isoDompurify.sanitize(String(marked.parse(String(caption))))); return; }
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

const router = Router();
router.post("/plan", (req: Request, res: Response, next: NextFunction): void => { planAllocations(req, res).catch(next); });
export default router;
