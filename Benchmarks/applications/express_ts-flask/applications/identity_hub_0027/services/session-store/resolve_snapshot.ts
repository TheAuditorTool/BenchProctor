// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["user-agent"] as string) || "";
  const persona = nodeUtil.format("%s", subtitle);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const excerpt = persona;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: excerpt });
  res.send(page);
}
