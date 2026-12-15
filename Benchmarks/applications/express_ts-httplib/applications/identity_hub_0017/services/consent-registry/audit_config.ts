// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const auditConfig = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers["x-custom-header"] as string) || "";
  const persona = `${notice}`;
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: persona });
  res.send(page);
}
