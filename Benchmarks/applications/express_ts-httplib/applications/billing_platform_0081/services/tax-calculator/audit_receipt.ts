// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const auditReceipt = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const arrears = `${memo}`;
  const dunning = isoDompurify.sanitize(String(arrears));
  res.send("<div>" + dunning + "</div>");
}
