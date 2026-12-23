// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const fetchReceipt = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["user-agent"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const _raw = subtitle;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  const persona = isoDompurify.sanitize(String(handshake));
  res.send("<div>" + persona + "</div>");
}
