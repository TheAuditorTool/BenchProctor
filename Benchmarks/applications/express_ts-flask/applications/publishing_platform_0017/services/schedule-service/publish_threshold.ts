// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const publishThreshold = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body?.payload as string) || "";
  const [addendum] = String(summary).split(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: addendum });
  res.send(page);
}
