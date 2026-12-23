// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const resolveDigest = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const ledger = decodeURIComponent(subject);
  const disbursement = shared.sanitizeHtml(ledger);
  res.send("<div>" + disbursement + "</div>");
}
