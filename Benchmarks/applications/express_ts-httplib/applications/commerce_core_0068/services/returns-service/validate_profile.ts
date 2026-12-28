// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const validateProfile = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body?.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const voucher = isoDompurify.sanitize(String(marked.parse(String(citation))));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + voucher + "</section>"); return;
}
