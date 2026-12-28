// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const buildIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const passage = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(passage);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(persona) });
  res.send(page);
}
