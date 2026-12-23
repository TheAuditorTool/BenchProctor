// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const compactProfile = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.accept as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const _raw = phrase;
  const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + addendum + "</section>"); return;
}
