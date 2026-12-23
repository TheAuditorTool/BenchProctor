// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const exportCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const _raw = phrase;
  const note = (_raw && _raw.length > 0) ? _raw : 'default';
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(note) });
  res.send(page);
}
