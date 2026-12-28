// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const archiveConfig = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.accept as string) || "";
  const byline = nodeUtil.format("%s", phrase);
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: byline });
  res.send(page);
}
