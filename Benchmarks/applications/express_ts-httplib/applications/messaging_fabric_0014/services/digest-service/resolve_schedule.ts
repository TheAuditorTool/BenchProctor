// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const resolveSchedule = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.referer as string) || "";
  const bulletin = nodeUtil.format("%s", summary);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: bulletin });
  res.send(page);
}
