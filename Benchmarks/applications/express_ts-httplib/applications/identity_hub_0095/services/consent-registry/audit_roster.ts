// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";
import Handlebars from "handlebars";

export const auditRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const parts: string[] = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  const footnote = isoDompurify.sanitize(String(persona));
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: footnote });
  res.send(page);
}
