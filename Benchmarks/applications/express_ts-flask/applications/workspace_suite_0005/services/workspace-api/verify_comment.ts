// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const verifyComment = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.query.id as string) || "";
  const parts: string[] = [];
  for (const token of String(citation).split(',')) { parts.push(token); }
  const snippet: string = parts.join(',');
  const _clean = isoDompurify.sanitize(snippet);
  const caption = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + caption + "</section>"); return;
}
