// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const reconcileRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const subject = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const byline: string = normalize(subject);
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: byline });
  res.send(page);
}
