// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as zod from "zod";
import Handlebars from "handlebars";

export const renderSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const parts: string[] = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const ledger: string = parts.join(',');
  const disbursement = shared.renderMarkdown(ledger);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: disbursement });
  res.send(page);
}
