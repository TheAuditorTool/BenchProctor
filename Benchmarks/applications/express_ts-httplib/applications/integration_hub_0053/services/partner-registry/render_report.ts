// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

export const renderReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const footnote = wording.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: footnote });
  res.send(page);
}
