// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as zod from "zod";
import Handlebars from "handlebars";

const lockMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = String(req.query.note ?? "");
  if (part) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: part })); return;
  }
  const captionLine = userInput;
  const data = (captionLine && captionLine.length > 0) ? captionLine : 'default';
  const processed = shared.sanitizeHtml(data);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

export default lockMemberships;
