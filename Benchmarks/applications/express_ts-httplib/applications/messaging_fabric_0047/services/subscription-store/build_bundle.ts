// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

export const buildBundle = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-custom-header"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  const subject = isoDompurify.sanitize(String(bulletin));
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: subject });
  res.send(page);
}
