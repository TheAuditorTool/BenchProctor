// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const annotateDecision = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const quotation = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const grievance = nodeUtil.format("%s", quotation);
  const verdict = shared.renderMarkdown(grievance);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
  res.send(page);
}
