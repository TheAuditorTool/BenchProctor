// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const enrichPolicy = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.accept as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const voucher = snippet != null ? snippet : '';
  const backorder = shared.renderMarkdown(voucher);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + backorder + "</section>"); return;
}
