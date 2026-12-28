// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const fetchThreshold = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.referer as string) || "";
  const heading = String(passage).replace(/\u0000/g, "");
  const blurb = heading.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: blurb });
  res.send(page);
}
