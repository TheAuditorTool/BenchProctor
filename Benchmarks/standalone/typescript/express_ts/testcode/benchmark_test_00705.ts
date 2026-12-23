// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";
import Handlebars from "handlebars";

export const prioritizeStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(req.query.note ?? "");
  if (caption) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: caption })); return;
  }
  const textPage = userInput;
  const data = (textPage && textPage.length > 0) ? textPage : 'default';
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}
