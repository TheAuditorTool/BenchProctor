// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as zod from "zod";
import Handlebars from "handlebars";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const montage: string = parts.join(',');
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
  res.send(page);
}
