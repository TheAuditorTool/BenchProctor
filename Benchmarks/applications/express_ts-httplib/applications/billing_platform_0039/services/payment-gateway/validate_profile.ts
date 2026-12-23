// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const validateProfile = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.referer as string) || "";
  const arrears = `${paragraph}`;
  const remittance = arrears.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
  res.send(page);
}
