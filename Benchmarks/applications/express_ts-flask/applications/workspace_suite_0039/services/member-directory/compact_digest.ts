// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import Handlebars from "handlebars";

export const compactDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const heading = nodeUtil.format("%s", headline);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: heading });
  res.send(page);
}
