// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const loadBatch = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-custom-header"] as string) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const persona: string = parts.join(',');
  const _clean = isoDompurify.sanitize(persona);
  const handshake = _clean;
  res.send("<div>" + handshake + "</div>");
}
