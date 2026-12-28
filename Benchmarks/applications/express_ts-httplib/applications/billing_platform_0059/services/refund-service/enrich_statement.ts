// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const enrichStatement = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.body?.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  let remittance;
  try { remittance = JSON.parse(wording).value || ""; }
  catch (e) { remittance = String(wording); }
  const dunning = shared.renderMarkdown(remittance);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + dunning + "</section>"); return;
}
