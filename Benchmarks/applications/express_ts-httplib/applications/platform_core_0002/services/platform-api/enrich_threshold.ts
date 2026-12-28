// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const enrichThreshold = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.accept as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  const handshake = isoDompurify.sanitize(String(marked.parse(String(persona))));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(handshake)) });
  res.send(page);
}
