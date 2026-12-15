// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const rotateBatch = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  let gauge;
  try { gauge = JSON.parse(tagline).value || ""; }
  catch (e) { gauge = String(tagline); }
  const cohort = shared.renderMarkdown(gauge);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + cohort + "</section>"); return;
}
