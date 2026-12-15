// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const resolveConfig = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-forwarded-for"] as string) || "";
  const arrears = nodeUtil.format("%s", headline);
  const remittance = arrears.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
  res.send(page);
}
