// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const publishHeader = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["x-forwarded-for"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const parts: string[] = [];
  for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  const summary = isoDompurify.sanitize(String(marked.parse(String(handshake))));
  res.send("<div>" + summary + "</div>");
}
