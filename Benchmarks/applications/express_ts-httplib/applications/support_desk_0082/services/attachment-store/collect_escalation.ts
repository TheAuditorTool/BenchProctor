// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const collectEscalation = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers["x-custom-header"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const parts: string[] = [];
  for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + grievance + "</section>"); return;
}
