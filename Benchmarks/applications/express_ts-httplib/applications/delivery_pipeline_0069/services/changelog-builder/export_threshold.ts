// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const exportThreshold = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["user-agent"] as string) || "";
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: snippet });
  res.send(page);
}
