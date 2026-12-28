// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const summarizeSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const _raw = preface;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: ledger });
  res.send(page);
}
