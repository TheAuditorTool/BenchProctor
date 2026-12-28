// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const pinPurchases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = String(req.query.headline ?? "");
  if (posting) {
    const textRow = posting.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + textRow + "</p>"); return;
  }
  const [data] = String(userInput).split(',');
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

const router = Router();
router.post("/pin", (req: Request, res: Response, next: NextFunction): void => { pinPurchases(req, res).catch(next); });
export default router;
