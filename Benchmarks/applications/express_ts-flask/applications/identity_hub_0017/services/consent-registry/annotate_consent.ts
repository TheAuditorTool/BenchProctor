// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const annotateConsent = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const persona = nodeUtil.format("%s", notice);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
  res.send(page);
}
