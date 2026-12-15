// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const annotatePromotion = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const voucher = String(transcript).replace(/\u0000/g, "");
  const _clean = isoDompurify.sanitize(String(voucher));
  const backorder = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + backorder + "</section>"); return;
}
