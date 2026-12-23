// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const formatWindow = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const _raw = headline;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  const remittance = isoDompurify.sanitize(String(ledger));
  res.send("<div>" + remittance + "</div>");
}
