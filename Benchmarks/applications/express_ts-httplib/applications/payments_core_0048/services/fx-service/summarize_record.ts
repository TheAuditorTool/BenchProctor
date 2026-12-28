// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-forwarded-for"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + tagline + "</section>"); return;
}
