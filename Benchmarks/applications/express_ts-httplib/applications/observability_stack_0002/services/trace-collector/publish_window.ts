// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

export const publishWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const cohort = decodeURIComponent(headline);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  const gauge = cohort;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: gauge });
  res.send(page);
}
