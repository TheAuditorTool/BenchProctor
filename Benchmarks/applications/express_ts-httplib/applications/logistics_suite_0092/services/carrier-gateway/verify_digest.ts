// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const verifyDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(summary);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: parcel });
  res.send(page);
}
