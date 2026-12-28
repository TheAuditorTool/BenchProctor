// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const pruneSummary = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const byline = String(transcript).split(/[ \t]+/).join(" ");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + byline + "</section>"); return;
}
