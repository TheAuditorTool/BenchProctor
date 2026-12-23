// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const annotateManifest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.accept as string) || "";
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: subtitle });
  res.send(page);
}
