// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as zod from "zod";
import Handlebars from "handlebars";

export const rotateRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const byline: string = normalize(subject);
  const addendum = shared.renderMarkdown(byline);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: addendum });
  res.send(page);
}
