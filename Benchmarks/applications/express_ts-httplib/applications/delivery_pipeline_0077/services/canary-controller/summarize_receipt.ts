// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const summarizeReceipt = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers["x-custom-header"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(quotation).split("\n").forEach(collect);
  const transcript: string = lines.join("\n");
  const citation = shared.sanitizeHtml(transcript);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + citation + "</section>"); return;
}
