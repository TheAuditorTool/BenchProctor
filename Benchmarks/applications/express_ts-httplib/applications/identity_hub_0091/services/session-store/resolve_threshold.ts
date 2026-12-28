// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

export const resolveThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: persona });
  res.send(page);
}
