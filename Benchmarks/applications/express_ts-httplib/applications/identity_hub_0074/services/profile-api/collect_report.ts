// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const collectReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subject);
  const transcript = isoDompurify.sanitize(String(marked.parse(String(persona))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: transcript });
  res.send(page);
}
